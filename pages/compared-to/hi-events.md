---
competitor_key: hi_events
selfhosted_chobble_key: chobble_selfhosted
selfhosted_competitor_key: hi_events_selfhosted
title: Hi.Events Alternative
meta_title: "Hi.Events Alternative (No Licence Fee) | Chobble"
meta_description: Compare Chobble Tickets and Hi.Events on cloud and self-hosted pricing, licences, server requirements, branding rules and event features.
permalink: /compared-to/hi-events/
eleventyNavigation:
  key: vs Hi.Events
  parent: Compared To
provider_facts:
  name: Hi.Events
  kind: ticketing
  calculator_keys:
    - hi_events
    - hi_events_selfhosted
  last_reviewed: "2026-07-25"
  registration_country: ireland
  ethical_basis:
    - independently-maintained
  per_ticket_platform_fee: percentage-plus-fixed
  managed_pricing: per-sale
  white_label: paid-add-on
  custom_domain: self-hosted
  public_website: hosted-event-pages
  self_hosting: same-product-with-conditions
  source_code: open-source-with-additional-terms
  agent_instructions: published
  local_dev_runtime: containers
  local_dev_source: bind-mounted
  local_dev_reload: hot-reload
  event_marketplace: not-documented
  attendee_cross_marketing: not-documented
  established: 2024
  public_api: included
  seating_plans: not-reviewed
  summary: "A source-published ticketing platform, hosted or self-hosted, with a per-ticket fee on its cloud service."
  notes:
    established: "The Hi.Events repository's first commit and first release tag are dated 24 May 2024 (github.com/HiEventsDev/hi.events, checked 11 August 2026)."
    local_dev_runtime: "Nine containers in docker/development/docker-compose.dev.yml: Laravel backend, two frontend variants, nginx, PostgreSQL, Redis, Mailpit, MinIO and a bucket initialiser. Backend and frontend directories are bind-mounted; the frontend containers run yarn dev watchers. Checked 30 July 2026."
    agent_instructions: "Repository root carries AGENTS.md, CLAUDE.md and .cursorrules. Checked 30 July 2026."
    ethical_basis: "Hi.Events is operated by Hi.Events Ltd. One developer accounted for most repository contributions when checked on 25 July 2026; public sources reviewed did not establish its funding status."
    per_ticket_platform_fee: "The cloud ticket fee is separate from Stripe payment processing."
    managed_pricing: "Hi.Events Cloud charges a percentage and fixed amount for each paid ticket."
    white_label: "Free self-hosting requires visible attribution; a commercial licence removes it."
    custom_domain: "A self-hosted deployment can use its configured domain; hosted custom-domain support was not established."
    public_website: "Hi.Events supplies a branded organiser homepage and event pages."
    source_code: "The self-hosted code uses AGPL-3.0 with additional attribution terms."
feature_table:
    shared:
      - "Open source with self-hosting option"
      - "Stripe payment processing"
      - "Apple Pay and Google Pay at checkout (via Stripe)"
      - "QR code scanning for check-in at the door, including offline scans (Hi.Events when the connection is lost; Chobble Tickets via opt-in browser offline mode for 12 hours)"
      - "API access for custom integrations"
      - "Custom questions at checkout"
      - "Event capacity limits"
      - "Email confirmations to attendees after booking"
      - "Free event support with no payment setup required"
      - "Refund processing"
      - "Recording payments taken outside checkout, such as cash or bank transfer, in the ledger"
      - "[Add-ons](/features/promo-codes-and-add-ons/) sold alongside tickets, such as merchandise, parking or meal upgrades"
      - "Embeddable ticket widgets for your own website"
      - "Multiple ticket types per event with shared capacity limits - both platforms support VIP, early bird, and tiered pricing with a shared attendee cap across ticket types"
    provider:
      - feature: "**Drag-and-drop event page builder**"
        detail: "a visual editor for designing event pages with custom layouts, images, and sections"
      - feature: "**Affiliate and referral tracking**"
        detail: "track which promoters and links are driving ticket sales with commission tracking"
      - feature: "**Custom PDF ticket designs**"
        detail: "design your own ticket layouts with branding, logos, and custom fields"
      - feature: "**Multi-currency support**"
        detail: "sell in different currencies for international events"
      - feature: "**Donation and tiered ticket types**"
        detail: "offer donation options and pricing tiers beyond fixed and pay-what-you-want"
      - feature: "**Custom fee management and per-event tax reporting**"
        detail: "add service fees, set VAT rates per event, and manage tax reporting. Chobble Tickets has [one tax setting for the site](/features/ledger/), not a separate rate per event or a service-fee builder"
      - feature: "**Real-time sales dashboard**"
        detail: "live analytics showing ticket sales, revenue, and check-in rates as they happen"
      - feature: "**Stripe Connect instant payouts**"
        detail: "receive payments directly to your Stripe account with faster payout times"
      - feature: "**Custom registration questions with more field types**"
        detail: "date pickers, checkboxes, per-ticket multiple-choice fields and other custom field types beyond Chobble Tickets' options (Chobble supports multiple-choice questions per order and encrypted free-text questions per order, listing or item)"
      - feature: "**Bulk messaging by ticket type**"
        detail: "send targeted emails and updates to attendees based on which ticket type they bought"
      - feature: "**Waitlists**"
        detail: "automatic notifications when places open up on sold-out events"
      - feature: "**Ticket transfers**"
        detail: "allow attendees to transfer their tickets to someone else"
      - feature: "**Automatic invoicing**"
        detail: "generate invoices for orders automatically. Chobble Tickets [invoices](/features/ledger/) are made by the organiser, one booking at a time, for a balance still owed"
      - feature: "**XLSX export**"
        detail: "export attendee and order data in Excel format (Chobble supports CSV only)"
      - feature: "**Branded organiser homepage**"
        detail: "a page showcasing all your events under your organiser profile"
      - feature: "**Multiple check-in lists**"
        detail: "create separate lists for different areas, gates, or purposes (Chobble Tickets' scanner can cover a whole [event group](/features/groups/))"
      - feature: "**Multi-language support**"
        detail: "serve the checkout in multiple languages"
      - feature: "**Hidden/locked tickets**"
        detail: "tickets hidden behind promo codes for presales, VIP access, or invite-only events"
      - feature: "**Abandoned cart handling**"
        detail: "detect and act on incomplete checkouts to recover lost sales"
      - feature: "**Event badge designer**"
        detail: "a browser-based badge design tool for printing attendee badges at events"
      - feature: "**SEO tools**"
        detail: "per-event custom meta titles, descriptions, Open Graph images, and XML sitemap generation"
      - feature: "**Marketing opt-in**"
        detail: "checkbox during checkout for attendees to opt into marketing communications"
    chobble:
      - feature: "**[Encryption at rest](/features/encrypted/)**"
        provider: "Not documented"
        detail: "attendee data is stored with hybrid RSA-OAEP + AES-256-GCM encryption rather than plain database rows"
      - feature: "**[Surcharges and returning-customer pricing](/features/promo-codes-and-add-ons/)**"
        detail: "beyond the promo codes and add-ons both platforms offer, a price rule can add a surcharge, scale a price, or change it for someone who has booked before"
      - feature: "**[Apple & Google Wallet tickets](/features/apple-wallet/)**"
        detail: "attendees can add tickets to their phone wallet"
      - feature: "**[ICS calendar feeds](/features/rss-and-calendar-feeds/)**"
        detail: "subscribers get automatic calendar updates"
      - feature: "**[RSS feeds](/features/rss-and-calendar-feeds/)**"
        detail: "syndicate your events to feed readers"
      - feature: "**[Pay-what-you-want pricing](/features/stripe-and-square/)**"
        detail: "let attendees choose their price"
      - feature: "**[Daily/recurring event support](/features/daily-events/)**"
        detail: "built specifically for events that repeat on a schedule with per-date capacity"
      - feature: "**[Event groups with shared capacity](/features/groups/)**"
        detail: "organise related events into collections for multi-event bookings with a single checkout, and use max attendees per group to create tiered ticket types (VIP, early bird, etc.) sharing a venue cap"
      - feature: "**[Scanner logins and per-ticket check-ins](/features/qr-code-check-ins/)**"
        detail: "door staff get their own login that opens only the scanner, and check-ins are counted per place, so a door can admit part of a booking"
      - feature: "**[Tax on bookings](/features/ledger/)**"
        detail: "set one site-wide rate, added to or included in listed prices, and record it in the ledger"
      - feature: "**[Admin API](/features/admin-api/)**"
        detail: "authenticated API with API keys for full event CRUD, booking creation and reading private data"
      - feature: "**[Custom email providers](/features/email-providers/)**"
        detail: "use Resend, Postmark, SendGrid, or Mailgun so emails come from your domain, not the platform's"
      - feature: "**[Customisable email templates](/features/email-templates/)**"
        detail: "full control over confirmation emails with Liquid syntax for a fully white-label experience"
      - feature: "**[Markdown event descriptions](/features/markdown-descriptions/)**"
        detail: "write content in markdown with header image uploads"
      - feature: "**[Custom domain support](/features/custom-domain/)**"
        provider: "Self-hosted deployments only"
        detail: "use your own domain name"
      - feature: "**[Public-facing website and CMS](/features/your-public-website/)**"
        detail: "a homepage, content pages, news posts, and a contact form with spam protection, edited from the admin panel in Markdown with [custom CSS](/features/customising-your-site/). Hi.Events provides event pages but not a full composable website"
      - feature: "**[Activity logs](/features/activity-logs/)**"
        detail: "full audit trail of all admin actions and booking activity"
      - feature: "**[Square payment support](/features/stripe-and-square/)**"
        detail: "Chobble supports Stripe, Square, and SumUp; Hi.Events is Stripe-only"
      - feature: "**No branding requirements**"
        detail: "Chobble's AGPLv3 licence has no \"Powered by\" requirement; Hi.Events requires visible \"Powered by Hi.Events\" branding unless you buy a $499+ commercial licence"
      - feature: "**Serverless edge deployment**"
        detail: "Chobble compiles to a single JS file that runs on Bunny.net edge scripts with a Bunny.net edge database, so there is no server to manage, no scaling to configure, and no database replication to maintain. Hi.Events needs a traditional server (2 CPU, 4GB RAM minimum) that you're responsible for keeping online, updated, and backed up"

blocks:
  - type: hero
    content: |-
      # Chobble Tickets vs Hi.Events

      Hi.Events is another open source ticketing platform, so this is a comparison between two projects with similar values but different approaches.
  - type: markdown
    content: |
      ## UK made & flat fee Hi.Events alternative

      Chobble Tickets is made in the UK by a community interest company, so
      prices are set in pounds and profit cannot be paid out to
      shareholders.

      Both platforms publish their source code, and both can be self-hosted.
      The hosted pricing differs: Hi.Events Cloud takes 0.75% + 40¢ per
      ticket sold, while Chobble Tickets charges a flat £50/year or £5/month
      with no per-ticket platform fee. Above roughly 116 tickets at £15 a
      year, the flat fee costs less.

      Chobble Tickets managed hosting runs on serverless edge infrastructure,
      so the organiser has no server to manage. Self-hosting either platform
      means running and updating your own infrastructure. Hi.Events
      self-hosting is AGPL-3.0 with additional attribution terms.
  - type: markdown
    content: |
      ## Two open source options

      [Hi.Events](https://hi.events) is another source-published ticketing
      platform, built with React and Laravel. Free self-hosting uses AGPL-3.0
      with additional attribution terms.

      Other open source comparisons cover
      [Pretix](/compared-to/pretix/) and
      [Swicket with alf.io](/compared-to/swicket/). The
      [open source page](/features/open-source/) describes Chobble Tickets
      without a competitor comparison.
  - type: markdown
    content: |
      ## Pricing comparison

      The pricing models are quite different:

      **Hi.Events Cloud** charges no upfront fee but takes 0.75% + 40¢ (~32p)
      per ticket sold, plus Stripe processing fees. You can pass these to the
      buyer or absorb them yourself. Free events are completely free.

      **Hi.Events Self-Hosted** has no platform fees at all. You only pay
      Stripe processing and your own server costs (roughly £16-32/month for
      hosting).

      **Chobble Tickets** charges a flat £50/year or £5/month (£25/year or
      £2.50/month for charities and community groups) with [no per-ticket
      platform fees](/features/no-per-ticket-fees/). You also pay Stripe,
      Square or SumUp processing fees on top.

      For small numbers of tickets, Hi.Events Cloud is cheaper since there's
      no annual fee. As volume grows, Chobble's flat fee becomes better
      value: if you sell more than about 116 tickets at £15 each in a year,
      you will pay less with Chobble Tickets.
  - type: include
    file: price-comparator.html
  - type: markdown
    content: |
      ## Feature comparison


  - type: include
    file: feature-table.html


  - type: markdown
    content: |
      ## Different philosophies

      The two platforms differ most in their underlying approach.

      **Hi.Events** is built on PHP/Laravel with a React frontend. It's a
      full-featured web application with a polished, modern UI aimed at
      nightclubs, festivals, conferences, and professional event organisers.
      It has instant Stripe Connect payouts and strong branding customisation.
      The self-hosted version requires a server with at least 2 CPU cores and
      4GB RAM.

      **Chobble Tickets** is built on Deno and compiles to a single
      JavaScript file that runs as an edge script on Bunny.net, with no
      traditional server required. Its database is a hosted libSQL database
      on Turso or Bunny, so there's no server to manage, no scaling to worry about, and no
      database replication to configure. It prioritises simplicity, privacy
      (hybrid RSA/AES encryption for attendee data), and predictable
      flat-rate pricing. It is aimed at community groups, schools, small
      organisers, and anyone who values data ownership over feature density.
      It is run by a Community Interest Company.
  - type: markdown
    content: |
      ## Licensing and self-hosted costs

      Both platforms are open source, but with very different licences and
      self-hosting economics:

      **Hi.Events** uses AGPL-3.0 with additional terms. The free self-hosted
      version requires a visible "Powered by Hi.Events" link. To remove
      branding, you need a commercial licence:

      - **Single Domain** - $499 (~£420) for one production domain
      - **Multi-Tenant (SaaS)** - available at higher tiers for running your
        own ticketing platform (contact Hi.Events for pricing)

      **Chobble Tickets** is open source with no branding requirements and
      no commercial licence needed. Self-host for free, modify as you like,
      and use your own domain at no extra cost.

      Hosting many organisers needs no separate tier. Rather than a paid
      multi-tenant licence, Chobble includes a
      [site builder](/install/) that provisions a separate site for
      each organiser, each with its own database and encryption key.
  - type: include
    file: price-comparator-selfhosted.html
  - type: markdown
    content: |
      The self-hosted comparison above uses the Hi.Events Single Domain
      commercial licence ($499/~£420) since most organisations will want to
      remove the "Powered by" branding. The Single Domain licence is
      perpetual for the covered version, so there is no annual fee. If
      you are happy keeping the branding, Hi.Events self-hosted is free,
      as Chobble Tickets is.
  - type: markdown
    content: |
      ## When Hi.Events might be better

      - You want a polished, modern UI with a visual page builder
      - You need affiliate tracking
      - You prefer a pay-per-ticket model with no upfront cost
      - You're running large nightlife events or festivals and want instant
        payouts
      - You need multi-currency support
      - You want a more feature-rich platform and don't mind the complexity
  - type: markdown
    content: |
      ## When Chobble Tickets might be better

      - You want predictable, flat-rate pricing with no per-ticket platform fees
      - Privacy and encryption matter to you
      - You prefer a serverless, edge-deployed platform with no server management
      - You're a charity, community group, artist or musician (£25/year or
        £2.50/month)
      - You want Apple/Google Wallet integration, calendar feeds, or RSS
      - You value a Community Interest Company over a traditional startup
  - type: markdown
    content: |
      ## Who builds Hi.Events?

      Hi.Events is operated by Hi.Events Ltd, an Irish company with company
      number 795885. Its main repository contributor previously created the
      open source ticketing project Attendize. Public sources checked on 25
      July 2026 did not establish the company's funding status.

      Free self-hosting uses AGPL-3.0 with an additional attribution
      requirement. A "Powered by Hi.Events" link must remain visible unless
      the operator buys a commercial licence. The $499 Single Domain licence
      covers the licensee's own events; providing ticketing to other organisers
      requires a different licence.

      Chobble Tickets publishes its full source with no attribution
      requirement and no commercial licence gate, because it is built by
      a one-person
      [Community Interest Company](https://www.gov.uk/government/publications/community-interest-companies-introduction)
      (CIC) whose assets are locked for community benefit, and anyone can
      self-host that source without depending on Chobble as a company. The
      [hosting page](/hosting/) describes its
      deployment options.
  - type: markdown
    content: |
      ## Pricing sources

      The pricing and company information was checked again on 25 July 2026. Fees
      may change.

      - [Hi.Events pricing](https://hi.events/pricing) - 0.75% + 40¢ per ticket (cloud)
      - [Hi.Events open source / self-hosted](https://hi.events/open-source-event-ticketing) - $499 single domain commercial licence
      - [Hi.Events Single Domain licence terms](https://hi.events/single-domain-licence)
      - [Hi.Events on GitHub](https://github.com/HiEventsDev/Hi.Events)
      - [Hi.Events terms](https://hi.events/terms-of-service) - Hi.Events Ltd company details
      - [Chobble Tickets features](/features/)
  - type: cta
    button:
      text: Get Started
      href: https://tix.chobble.com/listings
      variant: secondary
      size: lg
    content: |-
      ## Try Chobble Tickets

      Flat pricing, attendee data encrypted at rest and no per-ticket platform fee.
name: vs Hi.Events
---
