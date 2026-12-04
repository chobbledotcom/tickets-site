---
title: Admin API - Chobble Tickets
meta_title: Event Ticketing REST Admin API | Chobble Tickets
meta_description: Manage events and bookings programmatically with a RESTful JSON admin API. Create, update, delete, and list listings, groups, pages and bookings.
permalink: /features/admin-api/
eleventyNavigation:
  key: Admin API
  parent: Platform & Integrations
  order: 4
blocks:
  - type: hero
    class: gradient
    content: |-
      # Admin API

      The admin API lets another program manage a Chobble Tickets site with an API key instead of a login. A script, spreadsheet or shop screen can list, create, change and remove listings, groups, holidays, questions, attendee statuses and site pages, read a listing's attendees, and create a booking.
  - type: markdown
    content: |
      ## Full event management

      The admin API gives you complete CRUD control over your events:

      - **List events** - fetch all your events with attendee counts
      - **Get event** - retrieve a single event with full details
      - **Create event** - set up new events with all options including
        capacity, pricing, dates, custom fields, and more
      - **Update event** - modify any event property, with automatic slug
        uniqueness checking
      - **Delete event** - safely remove events with a confirmation step
        (you must provide the event name to confirm)
      - **Activate / deactivate** - toggle events on and off without
        deleting them

      Groups, [holidays](/features/daily-events/), listing attributes,
      [questions](/features/custom-questions/),
      [attendee statuses](/features/deposits-and-balance-payments/) and site
      pages have the same list, read, create, update and delete calls. An
      attribute's options and a question's answers can be created, changed
      and removed under their parent. The fixed home, contact and terms pages
      can be read and updated, because they are not user-made pages and cannot
      be created or removed.
  - type: split-image
    content: |
      ## Authentication

      The admin API supports two authentication methods:

      - **API keys** - generate keys in the admin panel, then pass them as
        Bearer tokens. Keys are stored securely using HMAC hashing, so the
        raw key is never saved to the database.
      - **Session cookies** - if you're already logged in, the API accepts
        your session cookie with a CSRF token header.

      API key authentication means you can integrate with CI/CD pipelines,
      cron jobs, or any system that can make HTTP requests, with no browser
      session needed.
    figure_src: /images/screenshots/named-admin-api-key.png
    figure_alt: An API keys page showing a key named Autumn programme with its creation date and a last-used date
    figure_caption: Each key carries the name its owner gave it, and the list shows when it was created and when it was last used.
  - type: markdown
    content: |
      ## Every event option

      The API exposes the same options as the admin panel: name, capacity,
      pricing (fixed or [pay-what-you-want](/features/stripe-and-square/)),
      descriptions, dates, locations,
      [groups](/features/groups/),
      contact field selection (email, phone, address),
      [webhook URLs](/features/webhooks/),
      [daily event settings](/features/daily-events/), registration
      deadlines, transferability, hidden events, and more.

      You send JSON, you get JSON back. No form encoding or multipart
      uploads to worry about.
  - type: markdown
    content: |
      ## Bookings and attendees

      A listing's attendees can be read, so scripts and dashboards pull the
      same attendee data you see in the admin panel. `POST
      /api/admin/attendees` creates a booking the way the manual-add form
      does. It records the contact details, one or more listing lines, an
      optional agreed price for each place on a line, payments already
      received, and named charges or writeoffs.

      The booking, its lines, its payments and its adjustments are saved in
      one transaction, and the ledger entries post in the same event group.
      The body can also carry the buyer's answers, an attendee status and a
      created time for a booking taken on an earlier day.

      A caller can choose the ticket token, so a retried create returns the
      stored booking instead of making a second one. The create may overbook
      a listing and never emails the buyer. Its response gives the balance
      including any tax.

      Combined with the [public API](/features/public-api/) (which needs
      no authentication for read-only event listings), the
      [webhooks](/features/webhooks/) system, and the
      [embeddable widget](/features/embeddable-widget/), you can build
      exactly the integration you need.
  - type: markdown
    content: |
      ## Example

      An owner makes a key called "Shopfront" on the API keys page and
      copies it straight away, because the site shows it only once. A
      script then sends `GET /api/admin/listings` with the header
      `Authorization: Bearer` followed by the key, and gets back every
      listing as JSON. The same key can `POST` a new listing, which goes on
      sale at once. The full list of calls is in the [API
      documentation](https://chobbledotcom.github.io/tickets/doc.ts/index.html).

      ## Limits

      A key acts as the site's owner within the API, so anyone holding it
      can change what you sell. It cannot open the admin pages a person
      uses, including the page where keys are made, and the owner can
      withdraw it at any time. The rules for keys are published as [test
      cases](https://github.com/chobbledotcom/tickets/blob/main/specs/access/letting-another-system-in.feature).

  - type: cta
    button:
      text: Read the API Docs
      href: https://chobbledotcom.github.io/tickets/doc.ts/index.html
      variant: secondary
      size: lg
    content: |-
      ## Automate your events

      Use the admin API to manage events from scripts, dashboards, or any tool that speaks HTTP.
name: Admin API
---
