import { z } from "zod";
import { account, HttpError, sameOrigin } from "../../../lib/auth";
import { postgresCode } from "../../../lib/founding-customer";
import { privateJson, readJson, safeHttpError } from "../../../lib/http";
import { query } from "../../../../../packages/db";

const details = z
  .object({
    business_name: z.string().trim().min(2).max(200),
    address: z.string().trim().min(1).max(240),
    country: z
      .string()
      .trim()
      .regex(/^[A-Za-z]{2}$/),
  })
  .strict();

export async function POST(request: Request) {
  try {
    sameOrigin(request);
    const actor = await account();
    if (
      actor.organisation_kind !== "CUSTOMER" ||
      actor.security_role !== "ORG_ADMIN"
    )
      throw new HttpError(403, "Access unavailable");
    const input = details.parse(await readJson(request));
    await query(actor, "select kxra.save_founding_business_details($1,$2,$3)", [
      input.business_name,
      input.address,
      input.country.toUpperCase(),
    ]);
    return privateJson({ saved: true });
  } catch (error) {
    if (postgresCode(error) === "42883")
      return privateJson(
        {
          error: "Business details cannot be recorded in this workspace yet.",
          code: "CUSTOMER_DETAILS_UNAVAILABLE",
        },
        503,
      );
    return safeHttpError(error);
  }
}
