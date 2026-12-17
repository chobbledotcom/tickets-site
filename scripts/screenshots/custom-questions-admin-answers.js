import { fillTripAndShirtCheckout } from "./_custom-questions-trip.js";
import { blurActiveElement } from "./helpers.js";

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

main {
  background: #f4f7fb;
  padding: 0.75rem;
}
`,
  elementSelector: "main",
  name: "custom-questions-admin-answers",
  run: async (context) => {
    await fillTripAndShirtCheckout(context, {
      shirtPrice: "0",
      tripPrice: "0",
    });
    await context.submit("main form");

    await context.page.goto("/admin/attendees");
    const href = await context.page
      .locator('a[href^="/admin/attendees/"]')
      .filter({ hasText: "Nadia Patel" })
      .first()
      .getAttribute("href");
    if (!href)
      throw new Error("Could not find Nadia Patel in admin attendees.");
    await context.page.goto(href);
    await context.page.evaluate(() => {
      for (const el of document.querySelectorAll(
        "main > nav, .entity-tabs, .record-sheet-sidebar, .entity-page-header a",
      )) {
        el.remove();
      }
      const doc = document.querySelector(".record-sheet-document");
      if (!doc) return;
      for (const child of [...doc.children].slice(2)) {
        child.remove();
      }
    });
    await blurActiveElement(context.page);
  },
};
