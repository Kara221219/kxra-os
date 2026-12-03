import { expect, test } from "@playwright/test";

test("business sprint pages redirect to founding pricing", async ({ page }) => {
  const response = await page.goto("/business-sprints");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveURL(/\/pricing$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Workspace plans",
  );
});
