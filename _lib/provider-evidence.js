/**
 * Turns a comparison page's `provider_facts` record into the pieces the page
 * renders for AI answer engines: a fee answer at the default calculator
 * volume, a dated facts table, question-shaped answers, and the JSON-LD that
 * describes the same facts to crawlers.
 *
 * The fee figures come from `_data/competitors.json`, the same source the
 * interactive price comparator uses, so the sentence on the page and the
 * slider result can never disagree. Facts the review did not record are
 * labelled rather than guessed, following `provider-directory.js`.
 */

import competitorsData from "../_data/competitors.json" with {
  type: "json",
};
import chobbleFacts from "../_data/chobble_provider_facts.json" with {
  type: "json",
};
import {
  AUTHOR_REF,
  DEFAULT_IMAGE_URL,
  PUBLISHER_REF,
  SITE_URL,
  SOFTWARE_REF,
} from "./seo-schema.js";
const DEFAULT_TICKETS = 200;
const DEFAULT_PRICE = 10;
const QA_LIMIT = 6;

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

/** Ordered fact fields the table shows, with their row labels. */
const FIELD_LABELS = [
  ["per_ticket_platform_fee", "Fee per paid ticket"],
  ["managed_pricing", "Organiser pricing"],
  ["white_label", "White-label branding"],
  ["custom_domain", "Custom domain"],
  ["public_website", "Where listings appear"],
  ["self_hosting", "Self-hosting"],
  ["source_code", "Source code"],
  ["public_api", "Public API"],
  ["seating_plans", "Seating plans"],
  ["event_marketplace", "Event marketplace"],
  ["attendee_cross_marketing", "Marketing to attendees"],
  ["registration_country", "Registered in"],
  ["ethical_basis", "Company structure"],
  ["established", "Trading since"],
];

/** Fact fields worth a question heading, with the question each becomes. */
const QA_FIELDS = [
  ["per_ticket_platform_fee", (name) => `How much does ${name} charge per ticket?`],
  ["managed_pricing", (name) => `What does ${name} cost an organiser?`],
  ["self_hosting", (name) => `Can you self-host ${name}?`],
  ["source_code", (name) => `Is ${name} open source?`],
  ["white_label", (name) => `Can you remove ${name} branding from ticket pages?`],
  ["custom_domain", (name) => `Can you use your own domain with ${name}?`],
  [
    "attendee_cross_marketing",
    (name) => `Does ${name} market other events to your attendees?`,
  ],
];

/** Phrases for every enum value the facts table can render without a note,
 * written the way a sentence would say them. Unlisted values fall back to
 * first-letter capitalisation, so a future enum degrades instead of breaking. */
const ENUM_PHRASES = {
    "not-documented": "Not documented",
    "not-reviewed": "Not reviewed",
    "not-offered": "Not offered",
    "none": "None",
    "included": "Included",
    "partial": "Partial",
    "higher-tier": "Higher tier",
    "paid-add-on": "Paid add-on",
    "self-hosted": "Self-hosted deployments",
    "by-arrangement": "By arrangement",
    "host-platform-dependent": "Depends on the host platform",
    "built-in": "Built in",
    "built-in-full": "Full public website built in",
    "platform-full": "The platform's own full website",
    "hosted-booking-pages": "Hosted booking pages",
    "hosted-event-pages": "Hosted event pages",
    "marketplace-pages": "Marketplace pages",
    "organiser-microsite": "An organiser microsite",
    "optional-network": "An optional network",
    "per-deployment": "Per deployment",
    "same-product": "Same product",
    "same-product-with-conditions": "Same product, with conditions",
    "community-edition": "Community edition",
    "different-community-edition": "A different community edition",
    "related-project": "A related project",
    "plugin-on-self-hosted-platform": "Plugin on a self-hosted platform",
    "source-available-internal-use": "Source available for internal use",
    "open-source": "Open source",
    "open-source-core": "Open source core",
    "open-source-with-additional-terms": "Open source with additional terms",
    "proprietary": "Proprietary",
    "proprietary-production-with-open-source-community-edition":
      "Proprietary in production; open-source community edition",
    "related-open-source-project": "Related open-source project",
    "source-available-delayed-open": "Source available, delayed open licence",
    "read-only": "Read-only",
    "percentage": "Percentage",
    "percentage-plus-fixed": "Percentage plus fixed",
    "per-transaction-percentage": "Percentage per transaction",
    "per-transaction-percentage-plus-fixed": "Percentage plus fixed per transaction",
    "fixed": "Fixed",
    "allowance-overage": "Allowance plus overage",
    "amount-not-published": "Amount not published",
    "voluntary-contributions": "Voluntary contributions",
    "flat-volume-independent": "Flat, volume-independent",
    "feature-tiered-volume-independent": "Feature tiers, volume-independent",
    "per-user-tiered-volume-independent": "Per-user tiers, volume-independent",
    "per-location-tiered-volume-independent": "Per-location tiers, volume-independent",
    "per-sale": "Per sale",
    "quote-based": "Quote-based",
    "ticket-volume-tiered": "Ticket-volume tiers",
    "no-mandatory-price": "No mandatory price",
    "organiser-controlled": "Organiser-controlled",
    "personalised-recommendations": "Personalised recommendations",
    "provider-content-and-events": "Provider content and events",
    "provider-events": "Provider events",
    "community-interest-company": "Community interest company",
    "australia": "Australia",
    "austria": "Austria",
    "canada": "Canada",
    "czech-republic": "Czech Republic",
    "france": "France",
    "germany": "Germany",
    "india": "India",
    "ireland": "Ireland",
    "israel": "Israel",
    "singapore": "Singapore",
    "switzerland": "Switzerland",
    "united-kingdom": "United Kingdom",
    "united-states": "United States",
};

/** Turns an enum value into readable text: dictionary phrase when one
 * exists, otherwise first-letter capitalisation of the hyphen-split words. */
const humanise = (value) => {
  if (Array.isArray(value)) return value.map((entry) => humanise(entry)).join(", ");
  if (typeof value === "string") {
    if (ENUM_PHRASES[value]) return ENUM_PHRASES[value];
    return value
      .split("-")
      .map((word, index) => (index === 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word))
      .join("-");
  }
  if (typeof value === "number") return String(value);
  return null;
};

const cellFor = (facts, field) => {
  const note = facts.notes?.[field];
  const value = facts[field];
  if (note) return note;
  if (value === undefined || value === null) return null;
  return humanise(value);
};

/** What one provider charges at the default volume, or null without data.
 * Per-ticket platform fees honour documented minimums and caps, such as
 * BookitBee's 50p minimum, where the calculator data records them. */
const costFor = (competitor) => {
  const sales = DEFAULT_TICKETS * DEFAULT_PRICE;
  const scale = (percent, fixed) =>
    (Number(percent) / 100) * sales + Number(fixed) * DEFAULT_TICKETS;
  let perTicketPlatform = Number(competitor.per_ticket_fee_percent) / 100 * DEFAULT_PRICE +
    Number(competitor.per_ticket_fee_fixed);
  if (competitor.per_ticket_fee_minimum !== undefined) {
    perTicketPlatform = Math.max(perTicketPlatform, Number(competitor.per_ticket_fee_minimum));
  }
  if (competitor.per_ticket_fee_maximum !== undefined) {
    perTicketPlatform = Math.min(perTicketPlatform, Number(competitor.per_ticket_fee_maximum));
  }
  const total =
    Number(competitor.annual_cost) +
    perTicketPlatform * DEFAULT_TICKETS +
    scale(
      competitor.payment_processing_percent,
      competitor.payment_processing_fixed,
    );
  return Number.isFinite(total) ? Math.round(total) : null;
};

/** The fee answer paragraph, or null when the provider has no calculator data.
 * Providers whose calculator rate is an estimate get the estimate said out
 * loud, and the review date is distinguished from a rate check, because the
 * date verifies the terms review, not the assumed rate. Figures carry the
 * documented VAT treatment where the review recorded one. */
const answerFor = (facts, competitor) => {
  const total = competitor ? costFor(competitor) : null;
  if (total === null) return null;
  const chobble = costFor(competitorsData.chobble);
  const vat = competitor.fee_vat === "exclusive"
    ? ", before VAT"
    : competitor.fee_vat === "inclusive"
      ? ", including VAT"
      : "";
  const base =
    `On ${DEFAULT_TICKETS} tickets at £${DEFAULT_PRICE} each, ` +
    `${facts.name}'s fees come to ${competitor.fee_estimate ? "about " : ""}£${total}${vat}. ` +
    `${chobbleFacts.name} costs £${chobble}, including its £50 annual fee and payment processing.`;
  if (competitor.fee_estimate) {
    return (
      base +
      ` The figure is an estimate held in this calculator, not a checked published rate;` +
      (facts.last_reviewed
        ? ` this site's review of ${facts.name}'s terms is dated ${dateFormatter.format(new Date(facts.last_reviewed))}, which does not verify the rate.`
        : "")
    );
  }
  return (
    base +
    (facts.last_reviewed
      ? ` ${facts.name}'s rates were checked on ${dateFormatter.format(new Date(facts.last_reviewed))}.`
      : "")
  );
};

const qaFor = (facts) =>
  QA_FIELDS.map(([field, questionFor]) => ({
    question: questionFor(facts.name),
    answer: facts.notes?.[field],
  }))
    .filter((entry) => Boolean(entry.answer))
    .slice(0, QA_LIMIT);

const rowsFor = (facts) =>
  FIELD_LABELS.map(([field, label]) => ({
    label,
    provider: cellFor(facts, field),
    chobble: cellFor(chobbleFacts, field),
  })).filter((row) => row.provider !== null || row.chobble !== null);

/** FAQPage and Article JSON-LD describing the same facts the page shows. */
const schemaFor = (facts, qa, { title, description, url }) => {
  const about = [{ "@type": "Organization", name: facts.name }, SOFTWARE_REF];
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: qa.map((entry) => ({
          "@type": "Question",
          name: entry.question,
          acceptedAnswer: { "@type": "Answer", text: entry.answer },
        })),
      },
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: title,
        description,
        url,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        inLanguage: "en-GB",
        image: DEFAULT_IMAGE_URL,
        author: AUTHOR_REF,
        publisher: PUBLISHER_REF,
        dateModified: facts.last_reviewed || undefined,
        about,
      },
    ],
  });
};

/**
 * The evidence record for one comparison page, or null off the comparison
 * pages. `competitor` comes from the page's `competitor_key`.
 * @param {Record<string, unknown>} facts A page's `provider_facts`.
 * @param {{ title?: string, page?: { url?: string }, competitor_key?: string }}
 *   data Eleventy page data.
 * @returns {Record<string, unknown> | null}
 */
export const providerEvidence = (facts, data) => {
  const competitor = competitorsData[data.competitor_key ?? facts.calculator_keys?.[0]];
  const qa = qaFor(facts);
  return {
    answer: answerFor(facts, competitor),
    last_reviewed_long: facts.last_reviewed
      ? dateFormatter.format(new Date(facts.last_reviewed))
      : null,
    rows: rowsFor(facts),
    qa,
    schema_json: schemaFor(facts, qa, {
      title: data.meta_title || data.title,
      description: data.meta_description,
      url: `${SITE_URL}${data.page?.url ?? ""}`,
    }),
  };
};

/**
 * The static fee table for `/compared-to/compare-all/`: every provider with
 * calculator data, sorted by what the organiser pays at the default volume,
 * so the figures exist in HTML without JavaScript.
 * @returns {{ tickets: number, price: number, sales: number, rows: Array }}
 */
export const feeTable = () => {
  const rows = Object.entries(competitorsData)
    .filter(([key]) => key !== "chobble_selfhosted")
    .map(([key, competitor]) => ({
      key,
      name: competitor.name,
      highlight: key === "chobble",
      estimate: Boolean(competitor.fee_estimate),
      vat: competitor.fee_vat,
      total: costFor(competitor),
    }))
    .filter((row) => row.total !== null)
    .sort((first, second) => first.total - second.total);
  return { tickets: DEFAULT_TICKETS, price: DEFAULT_PRICE, rows };
};
