---
title: Camping Hire - Chobble Tickets
meta_title: Bell Tent and Camping Equipment Hire Software | Chobble Tickets
meta_description: Take multi-day bell tent and camping kit hire bookings, with add-ons, delivery and collection run sheets, deposits and encrypted customer details.
permalink: /perfect-for/camping-hire/
ticket_evidence_capture: hireable-item-page
eleventyNavigation:
  key: Camping Hire
  parent: Perfect For
  order: 39
blocks:
  - type: hero
    content: |-
      # Camping and bell tent hire booking software

      Hire out bell tents, camp kitchens and kit for several days. Customers can choose extras and pay a deposit at booking. Staff can arrange delivery and collection.

      The setup fits a company that owns the tents and delivers them. It does not allocate pitches, track individual tent serial numbers or hold a refundable damage deposit.
    buttons:
      - text: Start for £5
        href: https://tix.chobble.com/listings
        variant: primary
        size: lg
      - text: See pricing
        href: /pricing/
        variant: secondary
        size: lg
  - type: stats
    dark: true
    items:
      - value: Multi-day
        label: Set the hire lengths you offer
      - value: Add-ons
        label: Furniture, stoves and extra kit
      - value: Delivered
        label: Drop-off and collection run sheets
      - value: £50
        label: Managed hosting per year
  - type: markdown
    content: |
      ## Tents, kit and hire lengths

      Each tent type is a [daily listing](/features/daily-events/) with a capacity equal to the number you own. A four-person bell tent and a six-person bell tent are separate listings, each with its own price and count.

      Publish a total price for each hire length. For example, a three-day hire from Friday to Sunday might cost £180. [Multi-day hire](/features/multi-day-hire/) counts calendar days, including both the first and last day. Describe any overnight stays separately so customers know when to expect collection.

      A paid booking uses a tent when payment confirmation arrives. If two payments reach the last tent for the same dates, the later one is refunded automatically. Checkout does not reserve it.
  - type: split-image
    content: |
      ## What the hirer fills in

      The tent hire form asks for a phone number and address as well as an email. In this example the hirer can choose one or two tents for the same date.
    figure_src: /images/screenshots/hireable-item-page.png
    figure_alt: Tent hire form with fields for a name, email, phone number, address, date and quantity
    figure_caption: 'The Tent page asks for contact details and a hire date in one form. <small><a href="https://github.com/chobbledotcom/tickets/blob/main/specs/catalogue/each-listing-type-has-a-guide.feature">(src)</a></small>'
  - type: split-icon-links
    content: |
      ## Add the extras at checkout

      Use [add-ons](/features/promo-codes-and-add-ons/) for camp kitchens, bedding, lighting, extra chairs and firewood. Each add-on can have its own stock limit and price. Check whether a stock limit suits your operation: it is not a separate per-day hire inventory for each extra.

      If a tent requires a particular extra, a [parent/child listing](/features/parent-child-listings/) can make one listing depend on another. A bell tent can require a bedding pack, for example, so the customer cannot check out without choosing one.

      A group of listings can also be sold on one page, which suits a package of tent, bedding and cooking kit.
    figure_items:
      - icon: hugeicons:shopping-cart-01
        text: Optional extras with their own stock
      - icon: hugeicons:link-04
        text: Require a bedding pack with a tent
      - icon: hugeicons:lock
        text: Customer answers stay encrypted
  - type: markdown
    content: |
      ## Delivery, collection and site details

      [Logistics](/features/logistics/) assigns each drop-off and collection to a driver or crew. The run sheet shows the address, phone number and a map link, and the crew marks each leg done.

      [Custom questions](/features/custom-questions/) can collect the pitch number, site name, arrival time and whether the customer has a vehicle. Answers are required before checkout and free-text answers are encrypted.

      [Postcode lookup](/features/postcode-lookup/) helps the customer enter a complete address, which staff can review before assigning the delivery.
  - type: markdown
    content: |
      ## Taking a damage deposit

      A Chobble deposit is a part-payment towards the hire price. The customer pays some of the price at booking and the rest through a balance link. That is not a refundable security deposit.

      For a damage deposit, add a mandatory fixed-price modifier or a percentage-based booking fee to the order. A part-payment can leave some of a fixed surcharge in the balance. After the kit is checked, return the unused amount from the Stripe, Square or SumUp dashboard.

      Chobble Tickets does not pre-authorise a card or hold the deposit. Partial refunds happen in the payment provider's dashboard, not in the Chobble admin panel, so the ledger does not reconcile them automatically. The [hire deposits guide](/guide/choosing-hire-software/security-deposits-for-hire/) explains the accounting.
  - type: markdown
    content: |
      ## Worked example

      A company has ten four-person bell tents and charges £180 for three days, Friday to Sunday. Eight bookings cover those dates, leaving two tents. A ninth booking leaves one tent. If two payments race for that last tent, the later order is refunded.

      The company adds a £75 damage deposit as a mandatory charge. Customers can choose a bedding pack and a camp kitchen as add-ons. Drivers see the Friday drop-offs and Sunday collections on their run sheets.

      The company does not assign a numbered tent to a customer. It counts how many tents of each type are available.
  - type: markdown
    content: |
      ## What this setup does not do

      - It does not allocate a numbered pitch or a specific tent.
      - It does not track individual tents or kit by serial number.
      - It does not hold or pre-authorise a refundable damage deposit.
      - It does not offer an arbitrary hourly time picker. Fixed hire times can be separate named listings in a group, but do not check overlaps with full-day hires.
      - It does not calculate delivery zones or optimise routes.

      A rental operations system is the better fit when every tent has its own cleaning, repair and parts history.
  - type: features
    dark: true
    intro_content: "## Features for camping hire"
    items:
      - icon: hugeicons:calendar-add-01
        description: Price three-day and week-long hires and check stock across the whole range.
        name: <a href="/features/multi-day-hire/">Multi-day hire</a>
      - icon: hugeicons:shopping-cart-01
        description: Sell bedding, camp kitchens and firewood as add-ons with their own stock.
        name: <a href="/features/promo-codes-and-add-ons/">Add-ons</a>
      - icon: hugeicons:delivery-truck-02
        description: Put drop-offs and collections on a driver's phone run sheet.
        name: <a href="/features/logistics/">Logistics</a>
  - type: markdown
    content: |
      ## Related uses

      [Hot tub hire](/perfect-for/hot-tub-hire/) uses the same delivered multi-day model. [Equipment hire](/perfect-for/equipment-hire/) covers tools and event kit, and [guided tours](/perfect-for/guided-tours/) covers bookings with a departure date rather than a hire range.
  - type: markdown
    content: |
      ## Other options you might be considering

      [Booqable](/compared-to/booqable/) tracks unique stock items and supports security deposits. [EZRentOut](/compared-to/ezrentout/) keeps asset maintenance and work-order records. [Goodshuffle Pro](/compared-to/goodshuffle-pro/) handles event rental inventory, dispatch and contracts. Each does more inventory work than Chobble Tickets and costs more.
  - type: cta
    button:
      text: Get Started
      href: https://tix.chobble.com/listings
      variant: secondary
      size: lg
    content: |-
      ## Take camping hire bookings

      Hosted Chobble Tickets costs £50/year or £5/month, with no per-booking platform fee. Payments go directly to your own account.
name: Camping Hire
---
