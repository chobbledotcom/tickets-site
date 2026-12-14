---
title: White Labelling - Chobble Tickets
meta_title: White Label Event Ticketing | Chobble Tickets
meta_description: Chobble Tickets carries no provider branding. Booking pages, tickets and emails use the organiser's name, domain and email address.
permalink: /features/white-labelling/
ticket_evidence_capture: physical-product-page
eleventyNavigation:
  key: White Labelling
  parent: Customising Your Site
  order: 0.5
blocks:
  - type: hero
    content: |-
      # White labelling

      Booking pages, tickets and emails carry the organiser's name and no Chobble branding. There is no "powered by" link, no higher tier and no add-on to buy.
  - type: markdown
    content: |
      ## What white labelling means here

      A white label product carries the name of the organisation using it
      rather than the name of the company that made it. Attendees who book a
      ticket see the organiser's site, and need not know which software
      produced it.

      Chobble Tickets is white label on every site, whether it is managed by
      Chobble or self-hosted. Some platforms sell branding removal as a paid add-on or
      restrict it to a higher plan.

      A platform's name on every ticket and checkout advertises the platform
      to every attendee, and turns the organiser's audience into the
      platform's audience. Chobble is paid by organisers for hosting, not
      for the attention of their attendees, so it leaves its name off.

      The public site and outgoing emails carry no Chobble branding by default.
      The only built-in Chobble link is in the footer of the administration
      area, which only logged-in staff see, and the Chobble name appears in
      the default web address until the organiser points a custom domain at
      the site. Owners who want to credit the software can optionally turn on
      a small credit link at the bottom of public pages, outgoing emails or
      both under Promote Chobble Tickets in settings.
  - type: split-image
    content: |
      ## A shop page in your colours

      The colours you choose also appear on [product pages](/features/purchasable-events/). In this example the studio uses a brown heading and matching button for orders of pottery.
    figure_src: /images/screenshots/physical-product-page.png
    figure_alt: Pottery order page with brown headings and fields for a name, email and address
    figure_caption: 'This Pottery order form asks for an address as well as a name and email. <small><a href="https://github.com/chobbledotcom/tickets/blob/main/specs/access/what-an-editor-can-do.feature">(src)</a></small>'
  - type: markdown
    dark: true
    content: |
      ## Where the organiser's name appears

      - **The web address.** Every managed site can register a free
        `yourname.tix.chobble.net` address from its settings, and a
        [custom domain](/features/custom-domain/) such as
        `tickets.example.org` can be connected to it at no extra charge, by
        adding one record with whoever the organiser bought the domain
        from.
      - **The public site.** The
        [built-in website](/features/your-public-website/) uses the site title,
        header image and content the organiser writes, with
        [light and dark themes](/features/light-and-dark-themes/) and custom
        CSS for colours, fonts and spacing.
      - **Emails.** Confirmations are sent through the organiser's account with
        [Resend, Postmark, SendGrid or Mailgun](/features/email-providers/), so
        they come from the organiser's own domain. The subject, HTML body and
        text body are [editable templates](/features/email-templates/).
      - **Tickets and check-in.** Ticket pages and QR codes sit on the same
        address as the rest of the site, which is the
        `yourname.tix.chobble.net` address until a custom domain is pointed at
        it.
      - **An existing website.** The
        [embeddable widget](/features/embeddable-widget/) puts the booking
        pages inside a site the organiser already runs. The
        [order widget](/features/order-widget/) turns that site's links into
        add-to-cart buttons and hands the chosen quantities off to the hosted
        checkout.
  - type: markdown
    content: |
      ## No attribution requirement

      Chobble Tickets is published under the
      [AGPL-3.0-only licence](/features/open-source/). The licence has no
      "powered by" or visible attribution term, so a self-hosted copy can
      remove or replace the branding without buying a commercial licence.

      Self-hosting has no Chobble software fee. The operator pays for
      infrastructure, email and payment processing instead.
  - type: markdown
    dark: true
    content: |
      ## No marketplace and no attendee marketing

      Chobble Tickets has no public event marketplace, so listings are not
      cross-promoted next to other organisers' events. Chobble does not email
      attendees about other events or build audience profiles from them, as
      described in [no attendee marketing](/features/no-spying/) and
      [who can see your data](/features/who-can-see-your-data/).

      [Which ticket apps let you remove branding](/guide/choosing-a-ticket-platform/remove-ticket-platform-branding/)
      compares how other providers price branding removal.
  - type: cta
    button:
      text: Sign Up
      href: https://tix.chobble.com/listings
      variant: secondary
      size: lg
    content: |-
      ## Run it under your own name

      Managed hosting costs £50/year or £5/month, or £25/year for charities, community groups, artists and musicians. White labelling is included.
name: White Labelling
---
