---
title: Selling Tickets - Chobble Tickets
meta_title: Sell Event Tickets Online in the UK | Chobble Tickets
meta_description: Sell event tickets online from your own site. Payments go to your Stripe, Square or SumUp account, tax is recorded, and Chobble takes no per-ticket fee.
permalink: /features/selling-tickets/
ticket_evidence_capture: listing-form
eleventyNavigation:
  key: Selling Tickets
  parent: Features
  order: 1
blocks:
  - type: hero
    content: |-
      # Sell event tickets and take bookings

      Chobble Tickets gives an event organiser a booking website that sells tickets online and pays the money into the organiser's own Stripe, Square or SumUp account. Managed hosting costs £50 a year or £5 a month, and Chobble takes nothing from each ticket sold.
  - type: markdown
    content: |
      ## How an online ticket sale works

      You create a listing with a name, price and number of places. Customers
      book on your site, at your [own domain](/features/custom-domain/) or a
      free tix.chobble.net address, and pay through the payment provider you
      connected. The customer gets a ticket with a [QR
      code](/features/qr-code-check-ins/), and the booking appears in your
      attendee list with any answers to your booking questions.

      The payment goes straight from the customer to your payment account.
      Chobble never holds ticket money. Your payment provider charges its own processing fee, and the [no
      per-ticket fees page](/features/no-per-ticket-fees/) works through what
      that adds up to at 50, 500 and 5,000 tickets a year.
  - type: split-image
    content: |
      ## Selling several events together

      Tick a [group](/features/groups/) on the listing form to put the concert on the festival page. In this example a customer books one place and chooses a T-shirt size. The organiser sees that answer in the concert list download.
    figure_src: /images/screenshots/listing-form.png
    figure_alt: Summer Concert listing with the Summer Festival group ticked below the description, date and location
    figure_caption: 'The organiser has added Summer Concert to the Summer Festival group. <small><a href="https://github.com/chobbledotcom/tickets/blob/main/specs/bookings/book-through-the-site.feature">(src)</a></small>'
  - type: markdown
    content: |
      ## Organisers selling tickets this way

      [Crumpsall Folk Club](https://tickets.crumpsallfolkclub.co.uk) in
      Manchester sells its monthly club nights from
      tickets.crumpsallfolkclub.co.uk. Each night has normal, solidarity and
      concession tickets as separate listings, plus raffle tickets for the
      half-time draw. The British Bourbon Society and Mane Events moved to
      Chobble Tickets from platforms that took a share of each sale, and their
      accounts are on the [reviews page](/reviews/).

      ## What Chobble Tickets does not do

      Chobble Tickets has no event marketplace, so it does not show your
      events to people browsing for something to do. Customers reach your
      booking site through your own website, social media and mailing list.
      It also has no seating plans, so it sells against a number of places
      rather than named seats.
  - type: features
    items:
      - description: Managed hosting costs £50/year or £5/month whatever the ticket volume, or £25/year for charities, community groups, artists and musicians. Chobble adds no percentage cut or per-ticket charge.
        name: <a href="/features/no-per-ticket-fees/">No per-ticket fees</a>
      - description: Accept payments through Stripe, Square or SumUp with fixed or pay-what-you-want prices. Record cash, bank transfers and money owed.
        name: <a href="/features/stripe-and-square/">Card and offline payments</a>
      - description: Set listed prices to include tax such as VAT or add tax at checkout, at a rate up to two decimal places. The ledger keeps the tax in its own account.
        name: <a href="/features/ledger/">Tax on bookings</a>
      - description: Collect donations, sell raffle tickets and take payments for items that do not require physical attendance.
        name: <a href="/features/purchasable-events/">Purchasable events</a>
      - description: Use a free listing for volunteer sheets, meal choices and other form-based sign-ups.
        name: <a href="/features/sign-up-forms/">Sign-up forms</a>
      - description: Create promo codes, automatic and returning-customer discounts, surcharges and stock-limited add-ons.
        name: <a href="/features/promo-codes-and-add-ons/">Discounts and add-ons</a>
      - description: Sell several listings together at one price with fixed quantities and price overrides for each member.
        name: <a href="/features/packages/">Packages</a>
      - description: Ask buyers to choose required extras or options when booking a parent listing.
        name: <a href="/features/parent-child-listings/">Parent and child listings</a>
      - description: Take a deposit at booking and provide a separate link for payment of the remaining balance.
        name: <a href="/features/deposits-and-balance-payments/">Deposits and balances</a>
      - description: Let a customer choose a booking length, with a separate price and capacity check for each day.
        name: <a href="/features/multi-day-hire/">Multi-day bookings</a>
      - description: Paid checkout does not reserve capacity. Recheck prices, capacity and booking rules when payment confirmation arrives, with an automatic refund when an order cannot be honoured.
        name: <a href="/features/overbooking-prevention/">Payment and capacity checks</a>
      - description: Issue full refunds for individual bookings or in bulk and keep the payment provider, tax and accounting ledger in sync.
        name: <a href="/features/refunds/">Refunds</a>
      - description: Set a minimum quantity per purchase on a listing, enforced on the booking page, the embeddable widget and the order widget cart. Raffle strips, drink tokens and hire places can be sold in packs without single-ticket orders.
        name: Minimum quantities
      - description: Set <a href="/features/terms-and-conditions/">terms and required contact fields</a>, plus <a href="/features/registration-deadlines/">booking cut-offs and purchase limits</a>.
        name: Booking rules
      - description: Let customers search for an address by postcode, with cached results stored in encrypted form.
        name: <a href="/features/postcode-lookup/">Postcode lookup</a>
  - type: cta
    button:
      text: Start for £5
      href: https://tix.chobble.com/listings
      variant: primary
      size: lg
    content: |-
      ## Create a hosted ticketing site

      Managed hosting includes every selling and payment feature with no per-ticket platform fee.
name: Selling Tickets
---
