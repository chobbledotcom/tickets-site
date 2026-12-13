---
title: Stripe, Square & SumUp - Chobble Tickets
meta_title: Stripe, Square & SumUp Payments - Chobble Tickets
meta_description: Accept payments via Stripe, Square, or SumUp with fixed pricing or pay-what-you-want, and automatic refunds.
permalink: /features/stripe-and-square/
ticket_evidence_capture: payment-provider-choice
eleventyNavigation:
  key: Stripe, Square & SumUp
  parent: Selling Tickets
  order: 0
blocks:
  - type: hero
    content: |-
      # Stripe, Square & SumUp payments

      Accept card payments through Stripe, Square, or SumUp with fixed pricing or pay-what-you-want, and process refunds directly from the admin panel.
  - type: split-image
    content: |
      ## Choose one provider

      Select Stripe, Square or SumUp for paid bookings. Credentials for the
      other providers remain saved when you switch, and the settings identify
      whether a configured key accepts test or live payments.
    figure_src: /images/screenshots/payment-provider-choice.png
    figure_alt: A screenshot of the payment provider settings, showing Stripe chosen from None, Square, Stripe and SumUp, and a saved Stripe test key
    figure_caption: 'Choose one active provider and keep saved credentials available when switching. <small><a href="https://github.com/chobbledotcom/tickets/blob/main/specs/payments/payment-provider-choice.feature">(src)</a></small>'
  - type: markdown
    content: |
      ## Three payment providers, your choice

      Chobble Tickets supports Stripe, Square and SumUp as payment providers,
      with one active provider per site. Connect your existing account by
      adding its credentials. Credentials for every provider are set
      through one form, and they remain saved when you
      switch. The settings also identify
      whether a configured key accepts test or live payments. Providers
      that the site's currency cannot use are hidden from checkout.

      Paid bookings continue to the provider's hosted checkout. Chobble
      Tickets records payment confirmation and refund results.

      Every night, an automated test opens a real browser, buys a ticket
      through each provider's test checkout and then refunds it. This finds
      changes on the provider's side that a simulated provider would miss.
      [Chobble Coding Standards](https://coding-standards.chobble.com/techniques/testing/real-endpoints/)
      describes the nightly run.

      When a buyer returns from the payment provider before confirmation
      has arrived, they see a waiting page with a Check again button
      instead of an error. For Stripe delayed payment methods that settle
      after checkout, Chobble Tickets records the order once payment
      succeeds.

      ## Square needs an email address

      You choose which contact fields a listing collects, and an email
      address is normally one you can leave out. Square is the exception.
      Its checkout is opened with the buyer's email address, and it refuses
      the payment link without one, so a paid Square listing has to ask for
      an email.

      Stripe and SumUp have no such requirement. A paid listing on either
      can collect a name and nothing else, and free listings take no payment
      provider at all.

      ## When a payment fails

      A failed payment gets its own page, and that page tells the owner why
      the payment failed. You can see what went wrong without opening the
      provider's dashboard.

      ## Flexible pricing

      Set a fixed ticket price, or enable
      [pay-what-you-want](/features/selling-tickets/) so attendees can
      choose how much to pay above a minimum amount. This is ideal for
      community events, fundraisers, or any situation where you want to let
      people contribute what they can.

      Free events are supported too. Set the price to zero and attendees
      can register without entering payment details.

      ## Automatic refunds

      Chobble Tickets can issue a
      [full refund for one booking or full refunds in bulk](/features/refunds/).
      The selected payment provider processes each refund and reports
      the result. Partial refunds must be handled in the provider's dashboard.
  - type: markdown
    content: |
      ## References

      - [Stripe UK pricing](https://stripe.com/gb/pricing) - 1.5% + 20p per transaction
      - [Square UK pricing](https://squareup.com/gb/en/pricing)
      - [SumUp UK pricing](https://www.sumup.com/en-gb/pricing/)
  - type: cta
    button:
      text: Get Started
      href: https://tix.chobble.com/listings
      variant: secondary
      size: lg
    content: |-
      ## Start accepting payments

      Connect Stripe, Square, or SumUp and
      [start selling tickets](/features/selling-tickets/) in minutes.
name: "Stripe, Square & SumUp"
---
