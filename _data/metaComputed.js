import fs from "node:fs";
import { join } from "node:path";
import metaData from "#data/meta.json" with { type: "json" };
import siteData from "#data/site.json" with { type: "json" };
import socialImage from "#data/social_image.json" with { type: "json" };
import { IMAGES_DIR } from "#lib/paths.js";

/**
 * Computes site metadata for schema.org JSON-LD, preserving `meta.json`'s
 * `sameAs` links alongside `site.json`'s socials and falling back to the site
 * social image when no `images/logo.png` exists so `WebPage.image` is never null.
 */
export default function () {
  const logoPath = join(IMAGES_DIR, "logo.png");
  const logoUrl = fs.existsSync(logoPath)
    ? `${siteData.url}/images/logo.png`
    : null;
  const defaultImageUrl = logoUrl ?? `${siteData.url}${socialImage.path}`;

  const founders = metaData.organization?.founders || [];
  const uniqueFounders = [
    ...new Map(founders.map((f) => [f.name, f])).values(),
  ];

  const socialUrls = Object.values(siteData.socials || {});
  const extraSameAs = metaData.organization?.sameAs || [];
  const sameAs = [
    ...new Set(
      [...extraSameAs, ...socialUrls].filter(
        (url) => url && !url.startsWith("/"),
      ),
    ),
  ];

  return {
    site: {
      name: siteData.name,
      description: siteData.description,
      url: siteData.url,
      ...(logoUrl && { logo: { src: logoUrl, width: 512, height: 512 } }),
    },
    language: metaData.language || "en-GB",
    image: { src: defaultImageUrl },
    organization: {
      name: metaData.organization?.name || siteData.name,
      url: siteData.url,
      ...(logoUrl && { logo: logoUrl }),
      ...metaData.organization,
      description: metaData.organization?.description || siteData.description,
      founders: uniqueFounders,
      sameAs,
    },
  };
}
