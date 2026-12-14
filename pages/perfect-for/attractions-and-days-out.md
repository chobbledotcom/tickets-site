---
title: Attractions and Days Out - Chobble Tickets
meta_title: Farm Park & Museum Booking Software | Chobble Tickets
meta_description: Booking system for farm parks, museums, and grottos. Dated entry with per-date capacity, QR check-ins at the gate, and a flat £50/year fee.
permalink: /perfect-for/attractions-and-days-out/
ticket_evidence_capture: day-pass-page
eleventyNavigation:
  key: Attractions & Days Out
  parent: Perfect For
  order: 10
blocks:
  - type: hero
    content: |-
      # Booking system for attractions and days out

      Sell dated admission tickets for farm parks, museums, grottos, and seasonal events. Visitors pick a date from a calendar, each date has its own capacity, and tickets are scanned at the gate with a phone.
  - type: split-icon-links
    content: |
      ## Dated entry with per-date capacity

      [Daily events](/features/daily-events/) give each date its own
      capacity, and visitors choose their day from a calendar picker. For paid
      admission, each date uses capacity only when payment confirmation
      arrives. If confirmed payments exceed a date's capacity, the later order
      is refunded automatically.

      Holiday and blackout dates stop bookings on days the attraction is
      closed. [Registration deadlines](/features/registration-deadlines/)
      close bookings automatically before each day starts, and
      [promo codes](/features/promo-codes-and-add-ons/) offer discounts and
      opt-in add-ons at checkout.

      For items without a dated visit, such as gift admissions or donations,
      [purchasable events](/features/purchasable-events/) take payment
      without an attendance date.

      The same setup covers farm parks, museums, heritage railways, indoor
      climbing centres, maize mazes and open gardens.
    figure_items:
      - icon: hugeicons:calendar-03
        text: Visitors pick a date from a calendar.
      - icon: hugeicons:user-list
        text: Each date has its own capacity.
      - icon: hugeicons:tag-01
        text: Promo codes and add-ons at checkout.
  - type: split-image
    content: |
      ## How visitors book a day pass

      The date and the number of passes are separate choices. The form also asks for a name and email, so the booking has a contact for the group.
    figure_src: /images/screenshots/day-pass-page.png
    figure_alt: Pass booking page asking for a name, email, visit date and quantity
    figure_caption: 'Visitors choose the day of their visit before selecting the number of passes. <small><a href="https://github.com/chobbledotcom/tickets/blob/main/specs/catalogue/each-listing-type-has-a-guide.feature">(src)</a></small>'
  - type: split-icon-links
    content: |
      ## Check-in at the gate

      Each booking carries a unique
      [QR code](/features/qr-code-check-ins/) that authorised staff scan in a
      browser with a phone camera. Before signal drops, staff can turn on
      offline mode for that door to save its ticket list for 12 hours and
      queue scans until back online. There is no dedicated scanner hardware to
      buy and no app for visitors to install.

      Visitors can add their tickets to
      [Apple Wallet or Google Wallet](/features/apple-wallet/), so the code
      is ready at the gate. [CSV exports](/features/csv-export/) filter by
      date and check-in status, giving you a visitor list for any day of
      the season.

      Chobble Tickets charges a flat £50/year with no per-ticket platform fee. An
      attraction selling 10,000 admissions in a season pays £50 for the
      year, while a platform charging £1 per ticket would collect £10,000
      from the same sales.
    figure_items:
      - icon: hugeicons:qr-code
        text: Scan tickets with any phone camera.
      - icon: hugeicons:smart-phone-01
        text: Tickets work in Apple and Google Wallet.
      - icon: hugeicons:money-receive-square
        text: £50/year flat, whatever your visitor numbers.
  - type: features
    dark: true
    intro_content: "## Features for attractions"
    items:
      - icon: hugeicons:calendar-03
        description: Per-date capacity with a calendar picker and configurable holiday and blackout dates for your opening season.
        name: <a href="/features/daily-events/">Daily events</a>
      - icon: hugeicons:qr-code
        description: Each booking gets a unique QR code that authorised staff scan at the gate through a browser with a phone camera. Opt-in offline mode caches a door's tickets for 12 hours.
        name: <a href="/features/qr-code-check-ins/">QR code check-ins</a>
      - icon: hugeicons:csv-02
        description: Export visitor lists as CSV, filtered by date and check-in status, for staffing and planning.
        name: <a href="/features/csv-export/">CSV export</a>
  - type: markdown
    content: |
      ## Related uses

      [Scare attractions](/perfect-for/scare-attractions/) covers a short
      seasonal run with timed entry.
      [Guided tours](/perfect-for/guided-tours/) covers departures with a
      group limit, and
      [soft play and stay-and-play](/perfect-for/stay-and-play/) covers
      repeating session times.
  - type: markdown
    content: |
      ## Other options you might be considering

      You might be considering
      [DigiTickets](/compared-to/digitickets/), which quotes per-sale
      pricing for attractions, [TicketSource](/compared-to/ticketsource/),
      a UK ticketing service with event listings, or
      [Eventbrite](/compared-to/eventbrite/), a marketplace with its own
      audience. Each comparison covers pricing, features and attendee
      data, and the [full list](/compared-to/) names every platform
      checked so far.
  - type: cta
    button:
      text: Get Started
      href: https://tix.chobble.com/listings
      variant: secondary
      size: lg
    content: |-
      ## Sell admission tickets online

      Sign up for managed hosting at £50/year or £5/month with no per-ticket platform fee. Ticket revenue goes directly to your own Stripe, Square or SumUp account.
name: "Attractions & Days Out"
---
