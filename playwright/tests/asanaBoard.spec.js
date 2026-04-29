import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";
import { DashboardPage } from "../pages/DashboardPage.js";
import tasks from "../fixtures/tasks.json" assert { type: "json" };
import { LoginData } from "../fixtures/login.js";

test.describe("Demo App — Data-driven tests", () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.login(LoginData.ADMIN.email, LoginData.ADMIN.password);
  });

  for (const t of tasks) {
    test(`Validate task "${t.task}" in ${t.suite}`, async ({ page }) => {
      const dashboard = new DashboardPage(page);

      await dashboard.openProject(t.suite);
      await dashboard.assertTask(t.column, t.task, t.tags);
    });
  }
});
