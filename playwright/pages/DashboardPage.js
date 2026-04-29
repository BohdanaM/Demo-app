import { expect } from "@playwright/test";

export class DashboardPage {
  constructor(page) {
    this.page = page;

    this.projectButton = (name) =>
      this.page.getByRole("button", { name });

    this.column = (name) =>
      this.page.locator("h2").filter({ hasText: name }).locator("..");

    this.taskCard = (columnName, taskName) =>
      this.column(columnName)
        .locator("h3")
        .filter({ hasText: taskName })
        .locator("..");

    this.taskTag = (taskCard, tag) =>
      taskCard.locator("span").filter({ hasText: tag });
  }

  async openProject(name) {
    await this.projectButton(name).click();
  }

  async assertTask(columnName, taskName, tags) {
    const task = this.taskCard(columnName, taskName);

    await expect(task).toBeVisible();

    for (const tag of tags) {
      await expect(this.taskTag(task, tag)).toBeVisible();
    }
  }
}
