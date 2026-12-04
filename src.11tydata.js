/**
 * Overrides the template's src.11tydata.js to give every page two pieces of
 * data the head tags, the layout, the navigation and the footer all read.
 *
 * `language` is the entry from `_data/languages.json` whose URL prefix the
 * page sits under, and `translation` is the set of URLs saying the same thing
 * in each language, keyed by language code, or null. A site that declares one
 * language gets that language on every page and null on every translation, so
 * nothing downstream has to ask whether the site is translated at all.
 *
 * `provider_directory` is the sorted provider list the provider directory
 * page renders, built from every comparison page's `provider_facts` plus
 * Chobble's own record. Only a page that sets `provider_directory_page` in
 * its front matter computes it, so every other page skips the work.
 */

import { execFileSync } from "node:child_process";
import { featureTable } from "./_lib/feature-table.js";
import { languageForUrl, translationForUrl } from "./_lib/i18n.js";
import { providerDirectory } from "./_lib/provider-directory.js";
import { feeTable, providerEvidence } from "./_lib/provider-evidence.js";
import {
  buildLlmsLinks,
  buildProviderDataset,
  datasetSchema,
  guideArticleSchema,
  providerDatasetCsv,
  reviewsSchema,
  softwareSchema,
} from "./_lib/seo-schema.js";

const gitDatesFor = (inputPath) => {
  const repo = process.env.GIT_DATES_REPO;
  if (!repo || !inputPath) return null;
  const rel = inputPath.replace(/^\.\//, "").replace(/^src\//, "");
  try {
    const out = execFileSync(
      "git",
      ["-C", repo, "log", "--follow", "--format=%aI", "--", rel],
      { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], timeout: 5000 },
    ).trim();
    if (!out) return null;
    const lines = out.split("\n").filter(Boolean);
    return { published: lines.at(-1), updated: lines[0] };
  } catch {
    return null;
  }
};

/**
 * Slides the fee answer in after the hero, and the facts table plus the Q&A
 * immediately before the trailing CTA (or at the end when there is no CTA).
 */
const withEvidenceBlocks = (blocks) => {
  const hero = blocks?.[0];
  if (!hero) return blocks;
  const rest = blocks.slice(1);
  const lastIsCta = rest.at(-1)?.type === "cta";
  const body = lastIsCta ? rest.slice(0, -1) : rest;
  const tail = lastIsCta ? [rest.at(-1)] : [];
  return [
    hero,
    { type: "include", file: "provider-answer.html" },
    ...body,
    { type: "include", file: "provider-evidence.html" },
    { type: "include", file: "provider-faq.html" },
    ...tail,
  ];
};

const isGuideArticle = (data) =>
  typeof data.page?.inputPath === "string" &&
  data.page.inputPath.includes("guide-pages/");

const datasetSchemaFor = (data) => {
  const url = data.page?.url;
  if (url === "/compared-to/providers/") {
    const dataset = buildProviderDataset(data.collections?.all ?? []);
    return datasetSchema(url, {
      name: "Ticketing and Hire Platforms Compared A to Z",
      description:
        "Structured comparison of 58 ticketing, booking and hire platforms plus Chobble Tickets, covering fees, open source status, self-hosting, white-labelling, APIs and company structure.",
      dateModified: dataset.latest_review_date,
    });
  }
  if (url === "/compared-to/compare-all/") {
    const dataset = buildProviderDataset(data.collections?.all ?? []);
    return datasetSchema(url, {
      name: "Event Ticketing Platform Fee Comparison Dataset",
      description:
        "Published annual subscription fees, per-ticket fees and card processing rates across 51 ticketing platforms compared against Chobble Tickets.",
      dateModified: dataset.latest_review_date,
    });
  }
  return undefined;
};

export default {
  layout: "base.html",
  eleventyComputed: {
    language: (data) => languageForUrl(data.page?.url),
    translation: (data) => translationForUrl(data.page?.url),
    metaComputed: (data) => {
      if (data.no_index || !data.metaComputed) return data.metaComputed ?? {};
      const lang = languageForUrl(data.page?.url);
      return { ...data.metaComputed, language: lang.hreflang };
    },
    provider_directory: (data) =>
      data.provider_directory_page
        ? providerDirectory(
            data.collections.all,
            data.chobble_provider_facts,
            new Date().getFullYear(),
          )
        : undefined,
    provider_dataset_json: (data) =>
      data.provider_dataset_page
        ? JSON.stringify(buildProviderDataset(data.collections?.all ?? []), null, 2)
        : undefined,
    provider_dataset_csv: (data) =>
      data.provider_dataset_csv_page
        ? providerDatasetCsv(buildProviderDataset(data.collections?.all ?? []))
        : undefined,
    llms_links: (data) =>
      data.llms_txt_page
        ? buildLlmsLinks(data.collections?.all ?? [])
        : undefined,
    provider_evidence: (data) =>
      data.provider_facts ? providerEvidence(data.provider_facts, data) : undefined,
    software_schema_json: (data) =>
      data.no_index ? undefined : softwareSchema(data.page?.url),
    guide_article_schema_json: (data) =>
      !data.no_index && isGuideArticle(data)
        ? guideArticleSchema(data, gitDatesFor(data.page?.inputPath))
        : undefined,
    dataset_schema_json: (data) =>
      data.no_index ? undefined : datasetSchemaFor(data),
    reviews_schema_json: (data) =>
      data.page?.url === "/reviews/" ? reviewsSchema() : undefined,
    feature_table_data: (data) => featureTable(data),
    blocks: (data) =>
      data.provider_facts ? withEvidenceBlocks(data.blocks) : data.blocks,
    fee_table: (data) => (data.fee_table_page ? feeTable() : undefined),
  },
};
