import {
  createGroup,
  createListing,
  createQuestion,
  enableFeature,
  publicPathFrom,
} from "./helpers.js";

export const fillLineAnswer = async (
  page,
  questionId,
  listingId,
  unit,
  value,
) => {
  const input = page.locator(
    `[name="question${questionId}_line${listingId}_0_0_ticket${unit}"]`,
  );
  await input.waitFor({ state: "visible" });
  await input.fill(value);
};

export const setupTripAndShirtGroup = async (
  context,
  { shirtPrice = "10.00", tripPrice = "12.00" } = {},
) => {
  await enableFeature(context, "questions");
  const tripId = await createListing(context, {
    name: "Science Museum Trip",
    values: {
      max_attendees: "60",
      max_quantity: "4",
      unit_price: tripPrice,
    },
  });
  const shirtId = await createListing(context, {
    name: "Custom Trip T-Shirt",
    values: {
      max_attendees: "60",
      max_quantity: "4",
      unit_price: shirtPrice,
    },
  });
  const groupId = await createGroup(context, {
    listingIds: [tripId, shirtId],
    name: "Year 5 Science Trip",
  });
  const pupilQuestionId = await createQuestion(context, {
    answerLevel: "quantity",
    assignAll: false,
    displayType: "free_text",
    listingIds: [tripId],
    text: "Pupil name",
  });
  const shirtQuestionId = await createQuestion(context, {
    answerLevel: "quantity",
    assignAll: false,
    displayType: "free_text",
    listingIds: [shirtId],
    text: "Name to print on T-shirt",
  });
  return { groupId, pupilQuestionId, shirtId, shirtQuestionId, tripId };
};

export const fillTripAndShirtCheckout = async (context, prices) => {
  const { groupId, pupilQuestionId, shirtId, shirtQuestionId, tripId } =
    await setupTripAndShirtGroup(context, prices);
  await context.page.goto(
    await publicPathFrom(context.page, `/admin/groups/${groupId}`),
  );
  await context.page.locator('[name="name"]').fill("Nadia Patel");
  await context.page.locator(`[name="quantity${tripId}"]`).selectOption("2");
  await context.page.locator(`[name="quantity${shirtId}"]`).selectOption("2");
  await fillLineAnswer(context.page, pupilQuestionId, tripId, 0, "Maya Patel");
  await fillLineAnswer(context.page, pupilQuestionId, tripId, 1, "Leo Patel");
  await fillLineAnswer(context.page, shirtQuestionId, shirtId, 0, "MAYA");
  await fillLineAnswer(context.page, shirtQuestionId, shirtId, 1, "LEO");
};
