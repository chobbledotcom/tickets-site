/**
 * Structured data (JSON-LD) and machine-readable dataset builders.
 *
 * Kept pure and small so Eleventy computed data and templates stay thin and
 * every schema graph references the same canonical `@id`s:
 *   - Organization: `https://tickets.chobble.com#organization`
 *   - SoftwareApplication: `https://tickets.chobble.com/#software`
 */

import chobbleFacts from "../_data/chobble_provider_facts.json" with {
  type: "json",
};
import competitorsData from "../_data/competitors.json" with { type: "json" };
import metaData from "../_data/meta.json" with { type: "json" };
import siteData from "../_data/site.json" with { type: "json" };
import socialImage from "../_data/social_image.json" with { type: "json" };

export const SITE_URL = siteData.url;
export const ORG_ID = `${SITE_URL}#organization`;
export const SOFTWARE_ID = `${SITE_URL}/#software`;
export const DEFAULT_IMAGE_URL = `${SITE_URL}${socialImage.path}`;

const founder = metaData.organization?.founders?.[0];

export const AUTHOR_REF = {
  "@type": "Person",
  name: founder?.name ?? "Stefan Burke",
  url: founder?.url ?? "https://stefn.co.uk",
};

export const PUBLISHER_REF = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: metaData.organization?.legalName ?? "Chobble CIC",
  url: SITE_URL,
};

export const SOFTWARE_REF = {
  "@type": "SoftwareApplication",
  "@id": SOFTWARE_ID,
  name: chobbleFacts.name,
};

const SOFTWARE_URLS = new Set([
  "/",
  "/pricing/",
  "/features/",
  "/hosting/",
  "/reviews/",
  "/de/",
  "/de/preise/",
  "/es/",
  "/es/precios/",
]);

const SOFTWARE_OFFERS = [
  {
    "@type": "Offer",
    name: "Annual managed hosting",
    price: "50.00",
    priceCurrency: "GBP",
    url: `${SITE_URL}/pricing/`,
  },
  {
    "@type": "Offer",
    name: "Monthly managed hosting",
    price: "5.00",
    priceCurrency: "GBP",
    url: "https://tix.chobble.com/listings?q_17=1",
  },
  {
    "@type": "Offer",
    name: "Discounted annual managed hosting (charities, community groups, artists and musicians)",
    price: "25.00",
    priceCurrency: "GBP",
    url: `${SITE_URL}/pricing/`,
  },
  {
    "@type": "Offer",
    name: "Discounted monthly managed hosting (charities, community groups, artists and musicians)",
    price: "2.50",
    priceCurrency: "GBP",
    url: `${SITE_URL}/pricing/`,
  },
  {
    "@type": "Offer",
    name: "Self-hosted software (AGPL-3.0-only)",
    price: "0",
    priceCurrency: "GBP",
    url: "https://github.com/chobbledotcom/tickets",
  },
];

const SOFTWARE_FEATURE_LIST = [
  "No per-ticket platform fees",
  "Direct Stripe, Square and SumUp payouts",
  "White-label public booking website and custom domains",
  "QR code tickets, check-in, Apple Wallet and Google Wallet passes",
  "RSA-OAEP and AES-256-GCM encryption of attendee personal data",
  "Deposits, balance payment links, promo codes and add-ons",
  "Public JSON API, authenticated admin API, webhooks and CSV exports",
  "AGPL-3.0-only open source code with self-hosting option",
];

/** SoftwareApplication JSON-LD for core product pages, or null elsewhere. */
export const softwareSchema = (url) => {
  if (!SOFTWARE_URLS.has(url)) return null;
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": SOFTWARE_ID,
    name: siteData.name,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Event ticketing software",
    operatingSystem: "Web",
    url: `${SITE_URL}/`,
    image: DEFAULT_IMAGE_URL,
    description: siteData.description,
    license: "https://www.gnu.org/licenses/agpl-3.0.html",
    isAccessibleForFree: false,
    codeRepository: "https://github.com/chobbledotcom/tickets",
    featureList: SOFTWARE_FEATURE_LIST,
    author: AUTHOR_REF,
    publisher: PUBLISHER_REF,
    offers: SOFTWARE_OFFERS,
  });
};

/** Article JSON-LD for guide pages (`guide-pages/*.md`). */
export const guideArticleSchema = (data, dates) => {
  const url = `${SITE_URL}${data.page?.url ?? ""}`;
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: data.name || data.title || data.meta_title,
    description: data.meta_description || data.subtitle,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    inLanguage: data.language?.hreflang ?? "en-GB",
    image: DEFAULT_IMAGE_URL,
    author: AUTHOR_REF,
    publisher: PUBLISHER_REF,
    ...(dates?.published && { datePublished: dates.published.slice(0, 10) }),
    ...(dates?.updated && { dateModified: dates.updated.slice(0, 10) }),
    about: [
      { "@type": "Thing", name: "Event ticketing software" },
      SOFTWARE_REF,
    ],
  });
};

const DATASET_LICENSE = "https://creativecommons.org/licenses/by/4.0/";

/** Dataset JSON-LD for `/compared-to/providers/` and `/compared-to/compare-all/`. */
export const datasetSchema = (pageUrl, { name, description, dateModified }) => {
  const url = `${SITE_URL}${pageUrl}`;
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Dataset",
    "@id": `${url}#dataset`,
    name,
    description,
    url,
    license: DATASET_LICENSE,
    isAccessibleForFree: true,
    creator: PUBLISHER_REF,
    publisher: PUBLISHER_REF,
    ...(dateModified && { dateModified }),
    distribution: [
      {
        "@type": "DataDownload",
        encodingFormat: "application/json",
        contentUrl: `${SITE_URL}/data/ticketing-providers.json`,
      },
      {
        "@type": "DataDownload",
        encodingFormat: "text/csv",
        contentUrl: `${SITE_URL}/data/ticketing-providers.csv`,
      },
    ],
  });
};

const REVIEWS = [
  {
    author: "Philip Dixon",
    url: "https://www.facebook.com/philip.dixon.100/posts/pfbid02xmMqjvkkzgz6ceShJhREFRXDF9uvfsowLVVeoFfwN52LzoaSVgCbdK5LC3VRWDYfl",
    body: "The system is straight forward, simple to use but feature packed. Constantly improving as well. Also very helpful, knowledgeable and quick at looking into problems or questions.",
  },
  {
    author: "Ben, Jersey Girls",
    url: "https://www.jersey-girls.co.uk",
    body: "The nice thing with Chobble Tickets is you don't really need to fight with it to get started. It works well pretty much out of the box with very little setup, whilst still being, at its heart, developer orientated. I dropped it into a static site without much hassle and had proper ticketing functionality without having to reinvent the wheel.",
  },
  {
    author: "Spencer, Elliott's Bouncy Castle Hire",
    url: "https://www.elliottsbouncycastlehire.co.uk/news/2026-02-13/new-ticket-platform-initial-review",
    datePublished: "2026-02-13",
    body: "From start to finish the first set-up took 20 minutes (including setting up Stripe), but then I made 3 more tickets for the event that took under a minute each time. Eventbrite takes £275 per event, but Chobble is £87.50. Sure, I have to pay £50 a year for Chobble, but that cost is absorbed in less than the first event.",
  },
  {
    author: "Chris, British Bourbon Society",
    url: "https://www.facebook.com/httkb/posts/pfbid0VPiUCz5UYAp8Z59LddLBw5GdGz3TA1xfErGmBhAP5dF7TisRNrXBZCadb4QP4T2Al",
    body: "Previously, we had always used Eventbrite which takes quite a large portion of the ticket sales as fees. Chobble tickets is very easy to use and takes no cut (even though Stripe takes a very small amount). It's also much better for refunds as Eventbrite doesn't refund the booking fee.",
  },
  {
    author: "Alan, Mane Events",
    url: "https://uk.trustpilot.com/reviews/6aaeccf7811cafb28ce8416b",
    body: "Previously we had used other software which would take a large percentage out of our tickets sold along with fees for using their system. Now we are with Chobble all our ticket sales are now ours and the small annual fee is fantastic for the service we received.",
  },
  {
    author: "Paul",
    url: "https://maps.app.goo.gl/kNqgHRNaMgPDp7Mo8",
    body: "Saves us a few bob and made it easier for customers! The QR system is a game changer! No more holding data on paper, it's now all simple.",
  },
  {
    author: "Andrew Lindfield",
    url: "https://maps.app.goo.gl/sZmxqVCGUWUW49qa6",
    body: "We've using Chobble Tickets for our parents association and it has been very easy and quick to set up and for parents to buy tickets. We even customised the appearance with the help of AI. It saves us per ticket sale costs compared to the alternatives so there is more money for us to donate.",
  },
  {
    author: "Chalkie's Dogs",
    url: "https://www.chalkiesdogs.co.uk",
    body: "Stefan is Responsive, he is friendly, the site is easy to navigate, setting up event tickets is a doddle, creating new listings for items that I sell is super quick, it's just all round very good!",
  },
];

/** Review JSON-LD list for `/reviews/`. */
export const reviewsSchema = () =>
  JSON.stringify({
    "@context": "https://schema.org",
    "@graph": REVIEWS.map((review, index) => ({
      "@type": "Review",
      "@id": `${SITE_URL}/reviews/#review-${index + 1}`,
      itemReviewed: SOFTWARE_REF,
      author: { "@type": "Person", name: review.author },
      reviewBody: review.body,
      url: review.url,
      ...(review.datePublished && { datePublished: review.datePublished }),
    })),
  });

const recordFromFacts = (facts, url) => {
  const key = facts.calculator_keys?.[0];
  const calc = key ? competitorsData[key] : null;
  return {
    name: facts.name,
    url: `${SITE_URL}${url}`,
    kind: facts.kind,
    last_reviewed: facts.last_reviewed,
    established: facts.established,
    registration_country: facts.registration_country,
    ethical_basis: facts.ethical_basis,
    per_ticket_platform_fee: facts.per_ticket_platform_fee,
    managed_pricing: facts.managed_pricing,
    white_label: facts.white_label,
    custom_domain: facts.custom_domain,
    public_website: facts.public_website,
    self_hosting: facts.self_hosting,
    source_code: facts.source_code,
    event_marketplace: facts.event_marketplace,
    attendee_cross_marketing: facts.attendee_cross_marketing,
    public_api: facts.public_api,
    seating_plans: facts.seating_plans,
    summary: facts.summary,
    fees: calc
      ? {
          annual_cost_gbp: calc.annual_cost,
          per_ticket_fee_percent: calc.per_ticket_fee_percent,
          per_ticket_fee_fixed_gbp: calc.per_ticket_fee_fixed,
          per_ticket_fee_minimum_gbp: calc.per_ticket_fee_minimum ?? null,
          per_ticket_fee_maximum_gbp: calc.per_ticket_fee_maximum ?? null,
          payment_processing_percent: calc.payment_processing_percent,
          payment_processing_fixed_gbp: calc.payment_processing_fixed,
          estimate: Boolean(calc.fee_estimate),
          vat: calc.fee_vat ?? null,
        }
      : null,
  };
};

const byProviderName = (a, b) =>
  a.name.toLowerCase().localeCompare(b.name.toLowerCase(), "en");

/** Structured provider dataset built from all comparison pages plus Chobble. */
export const buildProviderDataset = (pages) => {
  const providers = [
    ...pages
      .filter((page) => page.data?.provider_facts)
      .map((page) => recordFromFacts(page.data.provider_facts, page.url)),
    recordFromFacts(chobbleFacts, chobbleFacts.reference_url),
  ].sort(byProviderName);

  const reviewDates = providers
    .map((p) => p.last_reviewed)
    .filter(Boolean)
    .sort();

  return {
    name: "Chobble Tickets Ticketing and Hire Platform Dataset",
    publisher: "Chobble CIC",
    license: DATASET_LICENSE,
    source_url: `${SITE_URL}/compared-to/providers/`,
    latest_review_date: reviewDates.at(-1) ?? null,
    provider_count: providers.length,
    providers,
  };
};

const CSV_COLUMNS = [
  "name",
  "url",
  "kind",
  "last_reviewed",
  "established",
  "registration_country",
  "ethical_basis",
  "per_ticket_platform_fee",
  "managed_pricing",
  "white_label",
  "custom_domain",
  "public_website",
  "self_hosting",
  "source_code",
  "event_marketplace",
  "attendee_cross_marketing",
  "public_api",
  "seating_plans",
  "annual_cost_gbp",
  "per_ticket_fee_percent",
  "per_ticket_fee_fixed_gbp",
  "per_ticket_fee_minimum_gbp",
  "per_ticket_fee_maximum_gbp",
  "payment_processing_percent",
  "payment_processing_fixed_gbp",
  "fee_estimate",
  "fee_vat",
  "summary",
];

const escapeCsv = (value) => {
  if (value === null || value === undefined) return "";
  const str = Array.isArray(value) ? value.join(";") : String(value);
  return /[",\r\n]/.test(str) ? `"${str.replaceAll('"', '""')}"` : str;
};

const rowValues = (p) => [
  p.name,
  p.url,
  p.kind,
  p.last_reviewed,
  p.established,
  p.registration_country,
  p.ethical_basis,
  p.per_ticket_platform_fee,
  p.managed_pricing,
  p.white_label,
  p.custom_domain,
  p.public_website,
  p.self_hosting,
  p.source_code,
  p.event_marketplace,
  p.attendee_cross_marketing,
  p.public_api,
  p.seating_plans,
  p.fees?.annual_cost_gbp ?? "",
  p.fees?.per_ticket_fee_percent ?? "",
  p.fees?.per_ticket_fee_fixed_gbp ?? "",
  p.fees?.per_ticket_fee_minimum_gbp ?? "",
  p.fees?.per_ticket_fee_maximum_gbp ?? "",
  p.fees?.payment_processing_percent ?? "",
  p.fees?.payment_processing_fixed_gbp ?? "",
  p.fees ? p.fees.estimate : "",
  p.fees?.vat ?? "",
  p.summary,
];

/** Serialises the provider dataset to RFC 4180 CSV. */
export const providerDatasetCsv = (dataset) =>
  [
    CSV_COLUMNS.join(","),
    ...dataset.providers.map((p) => rowValues(p).map(escapeCsv).join(",")),
  ].join("\n");

/** Alphabetically sorted guide and comparison link lists for `/llms.txt`. */
export const buildLlmsLinks = (pages) => ({
  guides: pages
    .filter((p) => p.data?.["guide-category"])
    .map((p) => ({
      name: p.data.name,
      url: `${SITE_URL}${p.url}`,
      description: p.data.meta_description || p.data.subtitle || "",
    }))
    .sort(byProviderName),
  comparisons: pages
    .filter((p) => p.data?.provider_facts)
    .map((p) => ({
      name: p.data.provider_facts.name,
      url: `${SITE_URL}${p.url}`,
      summary: p.data.provider_facts.summary,
    }))
    .sort(byProviderName),
});
