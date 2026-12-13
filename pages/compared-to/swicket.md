---
title: Swicket Alternative
meta_title: "Swicket & alf.io Alternative (£50/yr) | Chobble"
meta_description: Compare Chobble Tickets with Swicket and alf.io on managed and self-hosted pricing, enterprise features, deployment, source licences and attendee data.
permalink: /compared-to/swicket/
eleventyNavigation:
  key: vs Swicket
  parent: Compared To
provider_facts:
  name: Swicket
  kind: ticketing
  calculator_keys: []
  last_reviewed: "2026-07-25"
  registration_country: switzerland
  ethical_basis:
    - not-documented
  per_ticket_platform_fee: not-documented
  managed_pricing: quote-based
  white_label: not-documented
  custom_domain: not-documented
  public_website: hosted-event-pages
  self_hosting: related-project
  source_code: related-open-source-project
  agent_instructions: not-found
  local_dev_runtime: containers
  local_dev_source: prebuilt-image
  local_dev_reload: rebuild-required
  event_marketplace: not-documented
  attendee_cross_marketing: not-documented
  established: not-reviewed
  public_api: included
  seating_plans: not-reviewed
  summary: "The managed enterprise service built on the open source alf.io platform, priced per contract."
  notes:
    established: "The underlying alf.io project has been active since 2014; no start year for the Swicket managed service was recorded."
    local_dev_runtime: "alf.io's docker-compose.yml runs the published alfio/alf.io image beside PostgreSQL 10 and mounts no source, so its documented development route is Gradle with Java 17 against that database. Checked 30 July 2026."
    agent_instructions: "The alf.io repository root carries no AGENTS.md or CLAUDE.md. Checked 30 July 2026."
    registration_country: "Swicket is run by Vivento Lab in Lugano, Switzerland; no registered legal entity was established in the sources reviewed."
    ethical_basis: "No charitable, co-operative or certified structure was established for Swicket. The related alf.io project has public finances on Open Collective."
    managed_pricing: "Swicket publishes no managed-service price and quotes contracts individually."
    public_website: "Swicket and alf.io provide hosted event-registration pages."
    self_hosting: "alf.io, the engine beneath Swicket, can be self-hosted; Swicket is the separate managed service."
    source_code: "alf.io is GPL-3.0; the page does not establish that all Swicket service additions share that licence."
blocks:
  - type: hero
    content: |-
      # Chobble Tickets vs Swicket

      Swicket is the commercial, managed version of the open source alf.io ticketing platform, built for large conferences and medical congresses. This page compares it to Chobble Tickets for independent event organisers.
  - type: markdown
    content: |
      ## UK made & flat fee Swicket and alf.io alternative

      Chobble Tickets is made in the UK by a community interest company and
      priced in pounds. Swicket is run by Vivento Lab in Lugano,
      Switzerland.

      Swicket is the managed service built on alf.io, the GPLv3 open source
      ticketing engine, and it is aimed at conferences and congresses of
      2,000 to 15,000 attendees. Pricing is quoted through a sales
      conversation.

      Chobble Tickets is aimed at smaller organisers. It costs £50/year or
      £5/month, or £25/year or £2.50/month for charities and community
      groups, you can sign up without talking to anyone, and the [source
      code](/features/open-source/) is published under AGPL-3.0-only.
  - type: markdown
    content: |
      ## What is Swicket?

      [Swicket](https://swicket.io) is the enterprise managed service built on
      top of [alf.io](https://alf.io), a GPLv3-licensed open source event
      attendance management system. Swicket is run by Vivento Lab (based in
      Lugano, Switzerland), and one of Swicket's co-founders (Celestino
      Bellone) is also a co-creator of alf.io itself.

      **alf.io** is the open source engine: a Java/Spring Boot application
      that handles ticket reservation, payment processing, and check-in. It's
      been active since 2014, has ~1,600 GitHub stars, and supports self-hosting
      via Docker, Kubernetes, Heroku, and more.

      **Swicket** wraps alf.io with managed infrastructure, enterprise SLAs
      (99.95% uptime), dedicated support, and additional modules like badge
      printing, CRM integrations (Salesforce, HubSpot), and abstract
      management for scientific conferences. It targets large events:
      2,000–15,000 attendees at tech conferences, medical congresses, and
      association meetings. Its [customer list](https://swicket.io) names
      Devoxx Belgium, Devoxx France, Devoxx United Kingdom, Spring I/O and
      CERN.

      So there are two comparisons here: **Chobble Tickets vs alf.io
      self-hosted**, and **Chobble Tickets vs Swicket managed**.

      Other open source comparisons cover
      [Hi.Events](/compared-to/hi-events/) and
      [Pretix](/compared-to/pretix/). The
      [open source page](/features/open-source/) describes Chobble Tickets
      without a competitor comparison.
  - type: markdown
    content: |
      ## Pricing comparison

      **alf.io self-hosted** is free. You pay only for your own server
      infrastructure and payment processing fees. The GPLv3 licence has no
      commercial restrictions beyond the copyleft requirement.

      **Swicket managed** does not publish its pricing. Based on their target
      market (enterprise clients like CERN and Devoxx), costs are negotiated
      per contract via a sales call.

      **Chobble Tickets managed** is £50/year or £5/month (£25/year or
      £2.50/month for charities and community groups) with [no per-ticket
      fees](/features/no-per-ticket-fees/). Self-hosted Chobble Tickets is
      free under AGPLv3. No sales call required for either option.
  - type: markdown
    content: |
      ## Feature comparison
  - type: markdown
    content: |
      ### Both alf.io / Swicket and Chobble Tickets handle

      - Online ticket sales with payment processing
      - QR code scanning for check-in at the door
      - Email confirmations to attendees after booking
      - Event capacity limits
      - Refund processing
      - Free event support
      - Open source code (alf.io: GPLv3; Chobble Tickets: AGPLv3)
      - Self-hosting option
      - API access for custom integrations
      - **Apple Wallet and Google Wallet** - attendees can save tickets to their
        phone wallet (alf.io supports Apple Pass and Google Wallet natively, but
        self-hosted deployments require you to configure your own Apple Developer
        and Google Wallet API credentials; Chobble Tickets managed handles this
        setup for all customers)
      - **Customisable email templates** - both platforms let organisers edit
        confirmation email content; alf.io uses MJML templates while Chobble
        Tickets uses Liquid syntax
      - **Configurable email providers** - both platforms support using
        third-party email services; alf.io self-hosted supports Mailgun, Mailjet,
        and SMTP (configured at the server level), while Chobble Tickets managed
        lets you switch between Resend, Postmark, SendGrid, and Mailgun through
        the admin UI so emails come from your own domain
  - type: markdown
    content: |
      ### alf.io / Swicket has features Chobble Tickets doesn't

      - **Multiple payment gateways** - Stripe, Mollie, Revolut, PayPal, bank
        transfer, and on-site payments, compared to Chobble's Stripe, Square, or SumUp
      - **14 languages** (alf.io) / **50+ languages** (Swicket) - built-in
        internationalisation for multilingual events
      - **Offline check-in stations** - alf.io-PI runs on Raspberry Pi
        hardware with local encryption and cross-station duplicate prevention
        (Chobble Tickets provides opt-in offline mode in a browser for 12
        hours, without dedicated hardware)
      - **Exhibitor lead capture** - sponsors and exhibitors can scan attendee
        badges to capture leads, with GDPR-compliant data handling
      - **Google Analytics integration** - built-in tracking for event pages
      - **Pre-pay and post-pay options** - flexible payment timing for
        different event types
      - **On-site badge printing** (Swicket) - instant badge generation and
        printing at check-in with customisable templates
      - **CRM integrations** (Swicket) - native sync with Salesforce,
        HubSpot, and Mailchimp
      - **Abstract management** (Swicket) - submission, review, and scheduling
        workflows for academic and medical conferences
      - **CME credit tracking** (Swicket) - continuing medical education
        credit management for medical congresses
      - **Group registration** (Swicket) - complex multi-attendee registration
        for corporate and association bookings
      - **Mobile conference app** (Swicket) - dedicated attendee app for
        navigation, schedules, and Q&A polling
      - **Live streaming** (Swicket) - virtual event and hybrid conference
        support
      - **Enterprise SLA** (Swicket) - 99.95% uptime guarantee with 24/7
        monitoring and dedicated account management
  - type: markdown
    content: |
      ### Chobble Tickets has features alf.io / Swicket doesn't

      - **[Encryption at rest](/features/encrypted/)** - attendee data is
        encrypted at rest with hybrid RSA-OAEP + AES-256-GCM, not just
        row-level database security
      - **Transparent flat pricing** - £50/year or £5/month managed hosting
        with no per-ticket platform fees, no sales calls, no contract negotiation
      - **[ICS calendar feeds](/features/rss-and-calendar-feeds/)** -
        subscribers get automatic calendar updates
      - **[RSS feeds](/features/rss-and-calendar-feeds/)** - syndicate your
        events to feed readers
      - **[Pay-what-you-want pricing](/features/stripe-and-square/)** - let
        attendees choose their own price
      - **[Daily/recurring events](/features/daily-events/)** - per-date
        capacity with calendar picker and holiday blackouts
      - **[Custom questions](/features/custom-questions/)** - add
        multiple-choice or free-text questions (one per order, or per listing
        or per item for free text) and collect answers at checkout
      - **[Webhooks](/features/webhooks/)** - outbound POST on every
        registration for custom integrations
      - **[Custom domain](/features/custom-domain/)** - your ticketing lives
        at your own web address (relevant vs Swicket managed; alf.io
        self-hosted runs on whatever domain you configure)
      - **[Public-facing website and CMS](/features/your-public-website/)**
        a homepage, content pages, news posts, and a contact form with
        spam protection, edited from the admin panel in Markdown with
        [custom CSS](/features/customising-your-site/)
      - **[Embeddable widget](/features/embeddable-widget/)** - drop an
        iframe into your own website
      - **[Event groups](/features/groups/)** - organise related events into
        collections for multi-event bookings with a single checkout
      - **No marketing to your attendees** - your audience stays yours
      - **Community Interest Company** - run by a CIC, with profits
        reinvested rather than distributed to shareholders
  - type: markdown
    content: |
      ## When Swicket / alf.io might be the better choice

      - You're running a large conference or medical congress with thousands of
        attendees
      - You need on-site badge printing, abstract management, or CME credit
        tracking
      - You need deep CRM integration with Salesforce or HubSpot
      - You want exhibitor lead capture with badge scanning
      - You need offline check-in stations (alf.io-PI on Raspberry Pi)
      - You need multilingual registration across 14–50+ languages
      - You want PayPal, Mollie, Revolut, or bank transfer alongside Stripe
      - You require enterprise SLAs and dedicated support (Swicket managed)
      - Budget is not a concern and you want a fully managed enterprise
        service
  - type: markdown
    content: |
      ## When Chobble Tickets is the better choice

      - You're a community group, school, charity, or independent venue
      - You want transparent, flat-rate pricing with no per-ticket platform fees
      - Privacy and [encryption](/features/encrypted/) matter to you (with
        organiser-key encryption for protected fields)
      - You want to start immediately without a sales call or contract
      - You want [calendar feeds](/features/rss-and-calendar-feeds/) or
        [RSS](/features/rss-and-calendar-feeds/)
      - You don't want a platform marketing to your attendees
      - You're a charity or community group (£25/year)
      - You want [webhooks](/features/webhooks/), a [public
        API](/features/public-api/), or an [admin API](/features/admin-api/)
  - type: markdown
    content: |
      ## Who owns Swicket and alf.io?

      Swicket presents itself as a product of Vivento Lab. Celestino Bellone,
      one of the people behind Swicket, is also a creator of
      [alf.io](https://github.com/alfio-event/alf.io), the open source engine
      beneath the managed service. Sylvain Jermini is another alf.io project
      administrator.

      alf.io itself is a community open source project licensed under
      GPL-3.0, with public finances on Open Collective. Open Collective lists
      Bellone and Jermini as administrators and Open Source Collective as the
      fiscal host.

      Swicket is a commercial service wrapped around a community project.
      Chobble Tickets is the opposite combination: a
      [Community Interest Company](https://www.gov.uk/government/publications/community-interest-companies-introduction)
      (CIC) run by one person, with its assets locked for community
      benefit, publishing its own product under
      [AGPL-3.0-only](/features/open-source/) that anyone can self-host
      without depending on Chobble as a company. The
      [hosting page](/hosting/) describes its deployment options.
  - type: markdown
    content: |
      ## Sources

      The information on this page was verified in March 2026.

      - [Swicket](https://swicket.io) - enterprise managed service built on alf.io (pricing on request)
      - [Swicket about page](https://swicket.io/about) - team and background
      - [alf.io](https://alf.io) - open source event attendance management (GPLv3)
      - [alf.io on GitHub](https://github.com/alfio-event/alf.io) - source code, 1.6k stars, 60+ contributors
      - [alf.io on Open Collective](https://opencollective.com/alfio) - project finances
      - [Vivento Lab and Swicket partnership](https://vivento.ch/en/blog/vivento-lab-and-swicket-a-strategic-partnership-bringing-technological-innovation-to-the-world-of-events) - partnership announcement
      - [Chobble Tickets features](/features/)
  - type: cta
    button:
      text: Get Started
      href: https://tix.chobble.com/listings
      variant: secondary
      size: lg
    content: |-
      ## Try Chobble Tickets

      Flat pricing, encrypted data, and no enterprise contracts required.
name: vs Swicket
---
