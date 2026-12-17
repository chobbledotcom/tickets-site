export const listingIdFrom = async (page, name) => {
  await page.goto("/admin/");
  const href = await page
    .locator('a[href^="/admin/listing/"]:not([href*="/new"])')
    .filter({ hasText: name })
    .first()
    .getAttribute("href");
  const id = href?.match(/^\/admin\/listing\/(\d+)/)?.[1];
  if (!id) throw new Error(`Could not find listing: ${name}`);
  return id;
};

/**
 * The Tickets app names its form fields in camelCase, with any number joined
 * straight on: max_attendees is maxAttendees and quantity_12 is quantity12.
 * Scenarios may still write the older snake_case names, so every name a helper
 * fills goes through this.
 */
export const formName = (name) =>
  name.replace(/_([a-z0-9])/g, (_, next) => next.toUpperCase());

export const setFormValues = async (page, formSelector, values) => {
  const form = page.locator(formSelector);
  for (const [field, value] of Object.entries(values)) {
    await form
      .locator(`[name="${formName(field)}"]`)
      .first()
      .evaluate(
        (input, nextValue) => Reflect.set(input, "value", nextValue),
        value,
      );
  }
};

export const blurActiveElement = (page) =>
  page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  });

export const waitForOrderTotal = (page, amount) =>
  page
    .locator(".order-summary-total")
    .getByText(amount, { exact: true })
    .waitFor();

export const addListingMoney = async (
  context,
  listingId,
  entryType,
  amount,
) => {
  const path = `/admin/ledger/revenue/${listingId}/add`;
  await context.page.goto(path);
  const formSelector = `form[action="${path}"]`;
  await setFormValues(context.page, formSelector, {
    amount,
    entryType,
  });
  await context.submit(formSelector);
  const resultPath = new URL(context.page.url()).pathname;
  if (resultPath !== `/admin/ledger/revenue/${listingId}`) {
    const message = await context.page.locator("main").textContent();
    throw new Error(`Could not add ${entryType} at ${resultPath}: ${message}`);
  }
};

export const createAttendee = async (
  { page, submit },
  { listingId, quantity = "1", startDate, values },
) => {
  const params = new URLSearchParams({ [`select_${listingId}`]: "1" });
  if (startDate) params.set("start_date", startDate);
  await page.goto(`/admin/attendees/new?${params}`);
  const formSelector = 'form[action="/admin/attendees/new"]';
  const form = page.locator(formSelector);
  const lineFieldName = await form
    .locator(`[name^="lineListing"][value="${listingId}"]`)
    .getAttribute("name");
  const lineIndex = lineFieldName?.match(/^lineListing(\d+)$/)?.[1];
  if (!lineIndex) throw new Error(`Could not find attendee line ${listingId}.`);
  const statusId = await form.locator('[name="statusId"]').inputValue();
  if (!statusId) throw new Error("Could not find the attendee status.");
  await setFormValues(page, formSelector, {
    ...values,
    [`qty${lineIndex}`]: quantity,
    statusId,
  });
  await submit(formSelector);
  const attendeeId = page.url().match(/\/admin\/attendees\/(\d+)/)?.[1];
  if (!attendeeId) {
    const message = await page.locator("main").textContent();
    throw new Error(`Could not create attendee for ${listingId}: ${message}`);
  }
  return attendeeId;
};

export const createListing = async (
  { page, submit },
  { choices = {}, fields = [], name, template = "custom", values },
) => {
  await page.goto(`/admin/listing/new?template=${template}`);
  const formSelector = 'form[action="/admin/listing"]';
  const form = page.locator(formSelector);
  await setFormValues(page, formSelector, values);
  for (const [field, values] of Object.entries(choices)) {
    for (const value of values) {
      await form
        .locator(`[name="${formName(field)}"][value="${value}"]`)
        .evaluate((input) => Reflect.set(input, "checked", true));
    }
  }
  for (const field of fields) {
    await form
      .locator(`[name="fields"][value="${field}"]`)
      .evaluate((input) => Reflect.set(input, "checked", true));
  }
  await setFormValues(page, formSelector, { name });
  const submittedName = await form.evaluate((element) =>
    String(new FormData(element).get("name")),
  );
  if (submittedName !== name) {
    throw new Error(`Could not fill listing name: ${submittedName}`);
  }
  await submit('form[action="/admin/listing"]');
  const resultPath = new URL(page.url()).pathname;
  if (resultPath !== "/admin" && resultPath !== "/admin/") {
    const message = await page.locator("main").textContent();
    throw new Error(`Could not create ${name} at ${resultPath}: ${message}`);
  }
  return listingIdFrom(page, name);
};

const EVERY_DAY = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export const createDailyListing = (
  context,
  { fields = ["email"], name, values },
) =>
  createListing(context, {
    choices: { bookable_days: EVERY_DAY },
    fields,
    name,
    values: { ...values, listing_type: "daily" },
  });

export const addDatedBooking = async (context, listingId, values) => {
  const path = `/admin/listing/${listingId}/attendees`;
  await context.page.goto(path);
  const form = `form[action="/admin/listing/${listingId}/attendee"]`;
  await setFormValues(context.page, form, values);
  await context.submit(form);
};

export const publicPathFrom = async (page, adminPath) => {
  await page.goto(adminPath);
  const href = await page
    .locator('a[href*="/ticket/"]:not([href$="/qr"])')
    .first()
    .getAttribute("href");
  if (!href) throw new Error("Could not find the public checkout link.");
  return new URL(href, page.url()).pathname;
};

export const publicPathFor = (page, listingId) =>
  publicPathFrom(page, `/admin/listing/${listingId}`);

export const openFilledListingCheckout = async (
  { page },
  { email, listingId, name },
) => {
  await page.goto(await publicPathFor(page, listingId));
  await page.locator('[name="name"]').fill(name);
  await page.locator('[name="email"]').fill(email);
};

export const setRequiredChildren = async (
  { page, submit },
  parentId,
  childIds,
) => {
  const form = `form[action="/admin/listing/${parentId}/children"]`;
  await page.goto(`/admin/listing/${parentId}/edit`);
  for (const childId of childIds) {
    await page
      .locator(`${form} [name="childListingIds"][value="${childId}"]`)
      .check();
  }
  await submit(form);
};

export const enableFeature = async ({ page, submit }, feature) => {
  await page.goto(`/admin/features/${feature}`);
  await page
    .locator('[name="enabled"][value="true"]')
    .evaluate((input) => Reflect.set(input, "checked", true));
  await submit(`form[action="/admin/features/${feature}"]`);
};

const assignQuestionListings = async (
  { page, submit },
  questionId,
  { assignAll, listingIds },
) => {
  if (!assignAll && listingIds.length === 0) return;
  const listingsForm = `form[action="/admin/questions/${questionId}/listings"]`;
  if (assignAll) {
    await page
      .locator(`${listingsForm} [name="assignAll"]`)
      .evaluate((input) => Reflect.set(input, "checked", true));
  }
  for (const listingId of listingIds) {
    await page
      .locator(`${listingsForm} [name="listingIds"][value="${listingId}"]`)
      .evaluate((input) => Reflect.set(input, "checked", true));
  }
  await submit(listingsForm);
};

export const createQuestion = async (
  context,
  {
    answerLevel,
    answers = [],
    assignAll = true,
    displayType,
    listingIds = [],
    text,
  },
) => {
  const { page, submit } = context;
  await page.goto("/admin/questions/new");
  const createForm = 'form[action="/admin/questions"]';
  await setFormValues(page, createForm, {
    displayType,
    ...(answerLevel ? { answerLevel } : {}),
    text,
  });
  await submit(createForm);
  const questionId = page.url().match(/\/admin\/questions\/(\d+)/)?.[1];
  if (!questionId) throw new Error(`Could not create question: ${text}`);
  const answerForm = `form[action="/admin/questions/${questionId}/answers"]`;
  for (const answer of answers) {
    await setFormValues(page, answerForm, { text: answer });
    await submit(answerForm);
  }
  await assignQuestionListings(context, questionId, { assignAll, listingIds });
  return questionId;
};

export const createGroup = async (
  { page, submit },
  { isPackage = false, listingIds, name },
) => {
  await page.goto("/admin/groups/new");
  await setFormValues(page, 'form[action="/admin/groups"]', { name });
  if (isPackage) {
    await page
      .locator('form[action="/admin/groups"] [name="isPackage"][value="1"]')
      .evaluate((input) => Reflect.set(input, "checked", true));
  }
  await submit('form[action="/admin/groups"]');
  const groupId = page.url().match(/\/admin\/groups\/(\d+)/)?.[1];
  if (!groupId) throw new Error(`Could not find group: ${name}`);
  for (const listingId of listingIds) {
    await page
      .locator(`[name="listingIds"][value="${listingId}"]`)
      .evaluate((input) => Reflect.set(input, "checked", true));
  }
  await submit(`form[action="/admin/groups/${groupId}/set-listings"]`);
  return groupId;
};

export const openFilledGroupCheckout = async (
  context,
  { email, expectedTotal, groupId, name, quantities },
) => {
  const { page } = context;
  await page.goto(await publicPathFrom(page, `/admin/groups/${groupId}`));
  await page.locator('[name="name"]').fill(name);
  await page.locator('[name="email"]').fill(email);
  for (const [listingId, quantity] of quantities) {
    await page.locator(`[name="quantity${listingId}"]`).selectOption(quantity);
  }
  await waitForOrderTotal(page, expectedTotal);
};

export const createModifier = async (
  { page, submit },
  { calcKind, code = "", direction, name, trigger, value },
) => {
  await page.goto("/admin/modifiers/new");
  const formSelector = 'form[action="/admin/modifiers"]';
  const form = page.locator(formSelector);
  const values = {
    calcKind,
    calcValue: value,
    code,
    direction,
    name,
    scope: "all",
    trigger,
  };
  await setFormValues(page, formSelector, values);
  await form
    .locator('[name="active"][value="1"]')
    .evaluate((input) => Reflect.set(input, "checked", true));
  await submit('form[action="/admin/modifiers"]');
};
