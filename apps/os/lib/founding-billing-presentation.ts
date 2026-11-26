export const foundingConnectedMessage = "Secure test billing is connected.";

export function foundingActiveLabel(
  periodEnd: Date | string | null | undefined,
) {
  if (!periodEnd) return "Founding plan · Active";
  const date = periodEnd instanceof Date ? periodEnd : new Date(periodEnd);
  if (Number.isNaN(date.getTime())) return "Founding plan · Active";
  const formatted = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/London",
  }).format(date);
  return `Founding plan · Active until ${formatted}`;
}

export function foundingSuccessNotice(active: boolean) {
  return active
    ? "Your subscription is confirmed."
    : "Your subscription is pending until Stripe confirms it.";
}

export function billingConnectedHref(href: string) {
  const url = new URL(href);
  url.searchParams.set("billing", "connected");
  return `${url.pathname}${url.search}`;
}
