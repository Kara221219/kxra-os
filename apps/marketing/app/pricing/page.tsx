import type { Metadata } from "next";
import Link from "next/link";
import { sprintPackages } from "../../lib/business-sprints";

export const metadata: Metadata = {
  title: "Pricing",
  alternates: { canonical: "/pricing" },
};

const pounds = (minor: number) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(minor / 100);

export default function Pricing() {
  return (
    <section className="ref-section ref-wrap ref-inner">
      <p className="ref-kicker">PRICING</p>
      <h1>Workspace plans</h1>
      <p className="ref-lead">
        One price for the workspace, not a charge per person inside the limit.
        You bring your own model accounts, so the software price does not
        include model usage. The founding price for one organisation is £29 a
        month or £290 a year. KXRA is not VAT registered, and VAT is not added.
      </p>
      <div className="ref-three">
        <article>
          <h2>Founding monthly</h2>
          <p>£29 a month for one organisation.</p>
          <p>The workspace subscription. Model usage is separate.</p>
          <Link className="ref-button ref-button-sage" href="/login">
            Open the workspace
          </Link>
        </article>
        <article>
          <h2>Founding yearly</h2>
          <p>£290 a year for one organisation.</p>
          <p>The same workspace subscription, billed yearly.</p>
          <Link className="ref-button ref-button-sage" href="/login">
            Open the workspace
          </Link>
        </article>
      </div>
      <p>
        <Link href="/#request-access">Request this plan</Link>
      </p>
      <h2>Separate services</h2>
      <div className="ref-three">
        {sprintPackages.map((item) => (
          <article key={item.key}>
            <h3>{item.name}</h3>
            <p>
              {item.priceMinor === null
                ? "Quoted after the scope is agreed."
                : `${pounds(item.priceMinor)}. ${item.summary}`}
            </p>
            <Link
              className="ref-text-link"
              href={
                item.key === "implementation"
                  ? "/custom-projects"
                  : `/business-sprints#${item.key === "decision-review" ? "decision-review" : "packages"}`
              }
            >
              {item.priceMinor === null
                ? "Discuss a scoped project"
                : "Request this service"}
            </Link>
          </article>
        ))}
      </div>
      <p>
        The founding prices are chosen in the private workspace. Checkout opens
        only when billing is enabled for that environment, and returning from
        checkout does not itself start access.
      </p>
      <p>
        <Link href="/approach">See how we work</Link>
      </p>
    </section>
  );
}
