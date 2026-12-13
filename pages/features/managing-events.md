---
title: Managing Events - Chobble Tickets
meta_title: Event Management, Check-In and Reporting | Chobble Tickets
meta_description: Manage event dates, staff, attendees, QR check-in, bulk setup, communications, refunds and CSV reporting from one administration area.
permalink: /features/managing-events/
eleventyNavigation:
  key: Managing Events
  parent: Features
  order: 2
blocks:
  - type: hero
    content: |-
      # Manage events after they go on sale

      Chobble Tickets is event management software for the work after a listing goes on sale: changing dates and prices, adding bookings by hand, giving each helper their own login, checking people in at the door and reporting what came in and went out.
  - type: split-image
    content: |
      ## Create and update listings

      Start with a focused listing type or open every option. Set the date,
      location, capacity and price from the same form, then return later to
      update the listing.
    figure_src: /images/screenshots/summer-sessions-listing-form.png
    figure_alt: Mobile listing form for Summer Sessions 2026 showing its description, date and Bristol venue
    figure_caption: Add the details attendees need from one mobile-friendly form.
  - type: markdown
    content: |
      ## A season in practice

      [Chalkie's School for Dogs](https://www.chalkiesdogs.co.uk) runs a
      programme of dog training classes, with listings such as "Total
      Recall (whistle)" and "Sunday School". A programme like that can be set up
      once as a [group](/features/groups/), copied for the next term with
      every date moved on, and checked in class by class from a phone. Phone
      bookings and cash payments can go in by hand, and the
      [ledger](/features/ledger/) shows what each class earned.

      ## What it leaves out

      Chobble Tickets does not plan staff rotas, book performers or run
      floor plans and seating. It covers the bookings, the people who made
      them and the money, and links to other tools through
      [webhooks](/features/webhooks/) and the [admin
      API](/features/admin-api/).

  - type: features
    items:
      - description: Scan each ticket with a phone camera or the built-in scanner. Staff can check a person in or out, and turn on offline mode before signal drops to queue scans until reconnected.
        name: <a href="/features/qr-code-check-ins/">QR check-in and check-out</a>
      - description: Give each date its own capacity and block bookings on holidays or closed dates.
        name: <a href="/features/daily-events/">Daily and repeating events</a>
      - description: Put related listings in one public group, share capacity or sell them together as a package.
        name: <a href="/features/groups/">Groups</a>
      - description: Invite owners, managers, editors, logistics agents and door scanners with separate accounts and role-based access.
        name: <a href="/features/users/">Team accounts</a>
      - description: Add walk-ins and complimentary tickets, agree a price for each place, record cash already taken, edit contact details and move registrations.
        name: <a href="/features/manual-attendees/">Attendee administration</a>
      - description: Collect multiple-choice or free-text answers (one per order, or one per listing or per item for free text) and include them in administration views, reports and confirmation emails.
        name: <a href="/features/custom-questions/">Custom questions</a>
      - description: Copy one listing, duplicate a whole group with shifted dates, apply shared defaults and change several listing statuses together.
        name: <a href="/features/bulk-event-management/">Duplicate and bulk-manage events</a>
      - description: Export a listing or group as JSON, or import a whole bundle, with prices, memberships and structure for another site.
        name: <a href="/features/catalogue-import-export/">Catalogue transfer</a>
      - description: Assign delivery, collection and servicing work, give agents a run sheet with editable day templates, and record each completed leg.
        name: <a href="/features/logistics/">Logistics</a>
      - description: Hold capacity for servicing, maintenance or staff use without creating a customer booking.
        name: <a href="/features/servicing-events/">Servicing holds</a>
      - description: Export listing, attendee and calendar data including revenue, payments, check-in state, answers and locations.
        name: <a href="/features/csv-export/">CSV reports</a>
      - description: Email one listing or a wider attendee segment with previews, saved drafts and unsubscribe handling.
        name: <a href="/features/bulk-email/">Attendee email</a>
      - description: Keep a dated audit trail of bookings, check-ins, offline door-list downloads, refunds and listing changes.
        name: <a href="/features/activity-logs/">Activity logs</a>
      - description: Use one double-entry ledger for card income, tax, offline payments, refunds and outstanding balances.
        name: <a href="/features/ledger/">Accounting ledger</a>
      - description: Read the administration guide inside each site when setting up a feature or training another team member.
        name: <a href="/features/admin-guide/">Built-in guide</a>
  - type: markdown
    content: |-
      ## Options on a listing

      A listing can carry options the buyer picks, such as a size, a
      session time or a merch variant. The buyer chooses from the options
      when booking, and the choice appears on the attendee roster.

      Options are distinct from [custom questions](/features/custom-questions/).
      A question collects an answer from the buyer. An option belongs to
      the listing itself, so the same option list applies to every booking
      on that listing.

      At the door, check-in matches the picked option rather than just the
      name, so two people called Jane with different sizes are told apart.
      The same choices show up on [group bookings](/features/groups/),
      where each listing keeps its own options.

      ## Warehouse and stock tracking

      An optional Warehouse feature in settings records physical equipment
      and the places that store it. Locations nest to match a building or van
      (site, zone, vehicle, aisle, rack, shelf and bin) and track live weight
      and volume usage against configured limits.

      Stock items hold a SKU (stock-keeping unit code), quantity for single
      items or bulk batches, status history (such as Available, Reserved,
      Checked out, Under maintenance or Damaged), movement history, private
      notes, images and shared attributes. Items can attach required or
      optional kit accessories with readiness checks and link to one or more
      listings with the quantity each booking needs, though Chobble Tickets
      does not assign individual serialised units to specific customer orders.
  - type: cta
    button:
      text: Start for £5
      href: https://tix.chobble.com/listings
      variant: primary
      size: lg
    content: |-
      ## Run events on a hosted site

      Managed hosting costs £5 a month or £50 a year and includes every administration feature.
name: Managing Events
---
