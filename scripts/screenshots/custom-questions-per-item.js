import { fillTripAndShirtCheckout } from "./_custom-questions-trip.js";
import { blurActiveElement, waitForOrderTotal } from "./helpers.js";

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
  --line-height: 1.5;
}

main {
  background: #ffffff;
  border: 1px solid #cddae8;
  border-radius: 12px;
  box-shadow: 0 8px 22px var(--color-shadow);
  margin-block: 0.5rem;
  padding: 1.1rem;
}

main h1 {
  color: #16345f;
  font-size: 1.6rem;
  margin-bottom: 0.25rem;
}

main form {
  gap: 0.7rem;
}

main .custom-question {
  background: #f5f9ff;
  border-color: #c8daf0;
  margin-block: 0.15rem;
  padding: 0.7rem 0.8rem;
}

main .custom-question legend {
  color: #16345f;
  font-weight: 700;
}

main button[type="submit"] {
  font-weight: 700;
}
`,
  elementSelector: "main",
  name: "custom-questions-per-item",
  run: async (context) => {
    await fillTripAndShirtCheckout(context);
    await waitForOrderTotal(context.page, "£44");
    await blurActiveElement(context.page);
  },
};
