"use client";

import React, { useState, type FormEvent } from "react";
import type { OutstandingTerms } from "../lib/founding-customer";

export default function FoundingCustomerDetails({
  businessName,
  businessAddress,
  businessCountry,
  termsInstalled,
  terms,
}: {
  businessName: string | null;
  businessAddress: string | null;
  businessCountry: string | null;
  termsInstalled: boolean;
  terms: OutstandingTerms[];
}) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setMessage("");
    try {
      for (const document of terms) {
        if (form.get(`accept-${document.presentationId}`) !== "on")
          throw new Error("Accept the customer terms before continuing.");
        const accepted = await fetch("/api/agreements", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            presentation_id: document.presentationId,
            response: "ACCEPTED",
            request_id: crypto.randomUUID(),
          }),
        });
        const acceptance = (await accepted.json()) as { error?: string };
        if (!accepted.ok)
          throw new Error(
            acceptance.error || "Customer terms were not recorded.",
          );
      }
      const response = await fetch("/api/founding-customer-details", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          business_name: form.get("business_name"),
          address: form.get("address"),
          country: form.get("country"),
        }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok)
        throw new Error(result.error || "Business details were not recorded.");
      window.location.reload();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Business details were not recorded.",
      );
      setBusy(false);
    }
  }

  return (
    <form className="panel" onSubmit={save} style={{ marginTop: 24 }}>
      <p className="eyebrow">Before payment</p>
      <h2>Business details and customer terms</h2>
      <p>
        Record the business name, address and country, and accept the customer
        terms, before a plan can be bought.
      </p>
      {!termsInstalled && (
        <p className="notice" role="status">
          Customer terms are not attached to this workspace yet, so a plan
          cannot be bought.
        </p>
      )}
      {terms.map((document) => (
        <article className="legal-document" key={document.presentationId}>
          <h3>{document.title}</h3>
          <div className="legal-copy">{document.body}</div>
          <label>
            <input
              type="checkbox"
              name={`accept-${document.presentationId}`}
              required
            />{" "}
            {document.acceptanceWording}
          </label>
        </article>
      ))}
      <label>
        Business name
        <input
          name="business_name"
          required
          minLength={2}
          maxLength={200}
          defaultValue={businessName || ""}
          autoComplete="organization"
        />
      </label>
      <label>
        Address
        <input
          name="address"
          required
          minLength={1}
          maxLength={240}
          defaultValue={businessAddress || ""}
          autoComplete="street-address"
        />
      </label>
      <label>
        Country
        <input
          name="country"
          required
          minLength={2}
          maxLength={2}
          defaultValue={businessCountry || ""}
          autoComplete="country"
          pattern="[A-Za-z]{2}"
          title="Two-letter country code, such as GB"
        />
      </label>
      <p className="subtle">Use the two-letter country code, such as GB.</p>
      <button type="submit" disabled={busy}>
        {busy ? "Saving business details…" : "Save business details"}
      </button>
      {message && (
        <p className="error" role="alert">
          {message}
        </p>
      )}
    </form>
  );
}
