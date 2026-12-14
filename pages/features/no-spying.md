---
title: No Attendee Marketing - Chobble Tickets
meta_title: Ticketing Without Attendee Marketing | Chobble Tickets
meta_description: Chobble Tickets stores encrypted booking records but does not use attendee data for advertising, audience profiles or marketing other organisers' events.
permalink: /features/no-spying/
ticket_evidence_capture: online-digital-page
eleventyNavigation:
  key: No Attendee Marketing
  parent: Platform & Integrations
  order: 2
blocks:
  - type: hero
    content: |-
      # No attendee marketing

      Chobble Tickets stores the booking records an organiser needs. Chobble does not use those records for advertising, audience profiles or marketing other events.
  - type: markdown
    content: |
      ## Managed hosting and attendee data

      Managed hosting stores attendee records in a database run for the organiser. Names, email addresses, phone numbers, addresses and custom answers are encrypted before storage.

      The application decrypts these fields when an authorised organiser views them. Chobble operates the hosting but does not use attendee records for its own marketing, advertising or product analytics.

      ## No attendee account

      Attendees do not need a Chobble account and are not asked to follow events on a Chobble marketplace. They are not added to a Chobble mailing list.

      Organisers decide which contact fields to collect. They can run free events without a payment provider and can make email addresses optional. There is one exception: a paid listing that takes payment through <a href="/features/stripe-and-square/">Square</a> has to ask for an email address, because Square's checkout will not open without one.
  - type: split-image
    content: |
      ## What a digital order collects

      An ebook needs no delivery address. The form for this [digital product](/features/purchasable-events/) asks for two details and shows the amount due below the button.
    figure_src: /images/screenshots/online-digital-page.png
    figure_alt: Ebook order form asking for a name and email and showing £9 due
    figure_caption: 'This order for an ebook asks for no postal address. <small><a href="https://github.com/chobbledotcom/tickets/blob/main/specs/catalogue/each-listing-type-has-a-guide.feature">(src)</a></small>'
  - type: markdown
    content: |
      ## Service providers

      A connected payment provider processes the details needed for paid bookings. A connected email provider receives the names and addresses needed to send messages chosen by the organiser.

      Chobble Tickets supports Stripe, Square and SumUp for payments. Organisers can configure Resend, Postmark, SendGrid or Mailgun for email, or run without those services when the event does not need them.

      ## How Chobble is funded

      Chobble's hosted service is funded by annual or monthly organiser fees. It has no advertising income and does not sell attendee data. Organisers pay for the hosting itself, so attendees are not a product Chobble needs to sell to anyone.

      Chobble is a community interest company. Its asset lock prevents profits and assets from being distributed to shareholders.

      [Who can see attendee data](/features/who-can-see-your-data/) gives a service-by-service breakdown. [Privacy controls](/features/privacy-controls/) explains export, retention and contact-erasure tools.
  - type: cta
    button:
      text: Start for £5
      href: https://tix.chobble.com/listings
      variant: primary
      size: lg
    content: |-
      ## Use managed hosting

      Managed hosting processes encrypted booking records without using them to market other events.
name: No Attendee Marketing
---
