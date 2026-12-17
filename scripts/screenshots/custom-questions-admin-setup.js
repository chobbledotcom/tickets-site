import { blurActiveElement, createQuestion, enableFeature } from "./helpers.js";

export default {
  css: `
:root {
  --border-radius: 8px;
  --color-accent: #dbeafe;
  --color-bg: #f4f7fb;
  --color-bg-secondary: #e6eef8;
  --color-link: #1d4e89;
  --color-secondary: #1d4e89;
  --color-secondary-accent: #1d4e8918;
  --color-shadow: #102a431a;
  --color-table: #1d4e89;
  --color-text: #16263b;
  --color-text-secondary: #4e637a;
  --font-family: Arial, Helvetica, sans-serif;
}
form[action="/admin/questions"] {
  background: #ffffff;
  border: 1px solid #cddae8;
  border-radius: 12px;
  box-shadow: 0 8px 22px var(--color-shadow);
  padding: 1.1rem;
}
`,
  elementSelector: 'form[action="/admin/questions"]',
  name: "custom-questions-admin-setup",
  run: async (context) => {
    await enableFeature(context, "questions");
    await createQuestion(context, {
      answerLevel: "booking",
      assignAll: false,
      displayType: "free_text",
      text: "Any food allergies?",
    });
    await createQuestion(context, {
      answerLevel: "listing",
      assignAll: false,
      displayType: "free_text",
      text: "Emergency contact for this session",
    });
    await createQuestion(context, {
      answerLevel: "quantity",
      assignAll: false,
      displayType: "free_text",
      text: "Pupil name",
    });

    await context.page.goto("/admin/questions/new");
    const form = context.page.locator('form[action="/admin/questions"]');
    await form.locator('[contenteditable="true"]').first().click();
    await context.page.keyboard.type("Name to print on T-shirt");
    await form.locator('[name="displayType"]').selectOption("free_text");
    await form.locator('[name="answerLevel"]').selectOption("quantity");
    await blurActiveElement(context.page);
  },
};
