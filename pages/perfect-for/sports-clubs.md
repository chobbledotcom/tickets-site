---
title: Sports Clubs - Chobble Tickets
meta_title: Sports Club Ticketing & Membership Payments - Chobble Tickets
meta_description: Match-day tickets, membership payments and training-session bookings for sports clubs, with £50 annual hosting and no Chobble per-ticket platform fee.
permalink: /perfect-for/sports-clubs/
ticket_evidence_capture: subscription-form
eleventyNavigation:
  key: Sports Clubs
  parent: Perfect For
  order: 13
blocks:
  - type: hero
    content: |-
      # Ticketing for sports clubs

      Sell match day tickets, collect membership payments and take training session bookings for a flat £50/year, with no Chobble per-ticket platform fee.
  - type: split-image
    content: |
      ## Tickets, subs, and session bookings

      Match and fixture tickets work like any other event. Each attendee
      gets a QR code ticket by email, and stewards
      [scan it at the gate](/features/qr-code-check-ins/) with a phone
      camera.

      [Purchasable events](/features/purchasable-events/) collect payments
      that have no event to attend, such as annual membership dues or
      seasonal subs. A [subscription listing](/features/purchasable-events/)
      charges a member again every week, month or year. Subscriptions need
      Stripe, and Chobble Tickets does not set up direct debits.

      For training sessions, [daily events](/features/daily-events/) give
      each date its own capacity and a calendar picker, with blackout
      dates for weeks when training is off.

      The same setup covers football and rugby clubs, cricket clubs, running
      and cycling clubs, swimming clubs and martial arts schools.
    figure_src: /images/screenshots/sports-club-programme.png
    figure_alt: A sports club's home fixtures group page listing three match listings at £8 each
    figure_caption: A season's home fixtures sit in one group, with membership and training bookings kept alongside them.
  - type: split-image
    reverse: true
    content: |
      ## Setting the membership fee

      The subscription form separates the joining payment from later payments. Here both boxes show £30 and the club has chosen to charge again each month.
    figure_src: /images/screenshots/subscription-form.png
    figure_alt: Club subscription settings showing £30 for the first payment, £30 for later payments and a monthly interval
    figure_caption: 'This club charges £30 on joining and £30 each month after that. <small><a href="https://github.com/chobbledotcom/tickets/blob/main/specs/catalogue/each-listing-type-has-a-guide.feature">(src)</a></small>'
  - type: split-icon-links
    content: |
      ## Built for committees

      [Groups](/features/groups/) organise a season of fixtures together,
      and attendees can book several fixtures in a single checkout.
      [Promo codes](/features/promo-codes-and-add-ons/) give members a
      discount code to use at checkout.

      Payments go through Stripe, Square, or SumUp directly to the club's
      own account. Community groups get a 50% discount, which brings the
      price to £25 a year or £2.50 a month.

      Every income figure comes from a
      [double-entry ledger](/features/ledger/), with date and event
      filters and per-account statements, and any list can be exported as
      a [CSV file](/features/csv-export/) for the treasurer.
    figure_items:
      - icon: hugeicons:money-send-02
        text: Payments go directly to the club's account
      - icon: hugeicons:csv-02
        text: Ledger statements and CSV exports for the treasurer
  - type: features
    dark: true
    intro_content: "## Features for sports clubs"
    items:
      - icon: hugeicons:user-multiple
        description: Invite committee members with their own logins. Owners get full access, and managers can handle events and check-ins.
        name: <a href="/features/users/">Committee access</a>
      - icon: hugeicons:calendar-03
        description: Group a season of fixtures so supporters can book several matches in one checkout.
        name: <a href="/features/groups/">Fixture groups</a>
      - icon: hugeicons:discount
        description: Create discount codes for members, with stock limits and scoping to specific events.
        name: <a href="/features/promo-codes-and-add-ons/">Member discounts</a>
  - type: markdown
    content: |
      ## Related uses

      [Personal trainers](/perfect-for/personal-trainers/) covers one-to-one
      and small-group coaching.
      [Fundraising and donations](/perfect-for/fundraising/) covers subs and
      appeals, and
      [community centres and village halls](/perfect-for/community-centres/)
      covers the halls clubs hire.
  - type: markdown
    content: |
      ## Other options you might be considering

      You might be considering
      [SignUpGenius](/compared-to/signupgenius/), whose free sign-up
      sheets carry advertising, or
      [Ticket Tailor](/compared-to/ticket-tailor/), a UK ticketing
      service. Each comparison covers pricing, features and attendee
      data, and the [full list](/compared-to/) names every platform
      checked so far.
  - type: cta
    button:
      text: Get Started
      href: https://tix.chobble.com/listings
      variant: secondary
      size: lg
    content: |-
      ## Set up your club

      Community sports clubs can sign up for managed hosting at £25/year or £2.50/month.
name: Sports Clubs
---
