import { test, expect, type Page } from "@playwright/test";
async function login(page: Page, fixture: string) {
  await page.goto("/login");
  await page.getByText("Local fixture identities", { exact: true }).click();
  await page.getByLabel("Synthetic identity").selectOption(fixture);
  await page.getByRole("button", { name: "Use fixture" }).click();
  await expect(page).toHaveURL(/\/os/);
}
test("partner discussion persists and owner-only tools are absent", async ({
  page,
}) => {
  await login(page, "partner");
  await page.goto("/os/workrooms/30000000-0000-4000-8000-000000000002");
  const title = `Browser discussion ${Date.now()}`;
  await page.getByLabel("Discussion title").fill(title);
  await page
    .getByLabel("Goal and context")
    .fill("Synthetic project discussion for acceptance.");
  await page
    .getByRole("button", { name: "Create discussion", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: title, exact: true }),
  ).toBeVisible();
  await page.getByLabel("Your reply").fill("A durable browser reply");
  await page.getByRole("button", { name: "Save reply", exact: true }).click();
  await expect(
    page.getByRole("region", { name: "Discussion replies" }),
  ).toContainText("A durable browser reply");
  await page.reload();
  await expect(
    page.getByRole("region", { name: "Discussion replies" }),
  ).toContainText("A durable browser reply");
  const download = await page.request.get(
    (await page
      .getByRole("link", { name: "Download discussion for an agent" })
      .getAttribute("href"))!,
  );
  expect(download.status()).toBe(200);
  expect(await download.text()).toContain("A durable browser reply");
  await expect(
    page.getByRole("link", { name: "Advisory Board", exact: true }),
  ).toHaveCount(0);
  expect((await page.request.get("/api/advisory-board")).status()).toBe(403);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  ).toBe(true);
});
