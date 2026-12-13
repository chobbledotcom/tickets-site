---
title: Ledger - Chobble Tickets
meta_title: Double-entry Ledger & Tax - Chobble Tickets
meta_description: Every income figure, tax, refund and balance comes from one double-entry ledger. Record VAT, filter by date and listing, and view per-account statements.
permalink: /features/ledger/
ticket_evidence_capture: listing-ledger
eleventyNavigation:
  key: Ledger
  parent: Managing Events
  order: 12
blocks:
  - type: hero
    content: |-
      # Accounting ledger

      Every income figure, tax, refund, and balance in Chobble Tickets comes from a single double-entry ledger. Filter by date and listing, view per-account statements, and record payments taken outside the checkout.
  - type: markdown
    content: |
      ## One source of truth for money

      Every money figure in the platform - listing income, attendee balances,
      modifier revenue, refunds, booking fees, and tax - is derived from a
      single double-entry ledger. Automated checkout and refund entries are
      append-only. Owner-created manual entries can be edited or deleted with
      confirmation controls.

      When you view an event's income, an attendee's balance, or a promo
      code's revenue, the figure is calculated from the ledger at that moment.

  - type: markdown
    content: |
      ## The ledger page

      The admin ledger page shows recent transfers with a date-range filter
      and a per-event filter. You can switch between a plain-language view
      ("Payment received for...") and a double-entry view showing where money
      moved from and to.

      A stats table at the top summarises the selected range: total income,
      customer balances due, total refunded, booking fees, the cost of
      [servicing events](/features/servicing-events/) and the net after those
      service costs. When you filter to a single event, it shows gross ticket
      sales, income earned, refunds, costs and the net balance in the ledger.
  - type: markdown
    content: |
      ## Tax on bookings

      The Tax section in settings has three choices: no tax, tax added to
      listed prices, or tax included in listed prices. The rate takes up to
      two decimal places, and 0% is a valid choice. This suits taxes such as
      VAT. When tax applies, a sale records its ticket income and its tax as
      separate ledger entries.

      A customer pays the tax-inclusive total, and public ticket cards show
      any added tax alongside the order total. Tax added to a listed price
      sits on top of that price, so the listing earns the listed price and
      the tax account holds the rest. Tax included in a listed price comes
      out of it, so the listing earns the price less the tax, and a refund
      reverses the tax as well as the sale.

      Changing the Tax setting does not rewrite an existing booking. Saving
      an attendee applies the current setting to that booking, shows the tax
      and balance change before you accept it, and takes or returns no money.
      Extra charges added on a booking's Ledger tab offer a tax choice using
      the booking's saved tax rate, editing or deleting a taxed charge
      recalculates the booking's tax, and the [admin API](/features/admin-api/)
      supports marking new adjustments as taxable and reports the resulting
      balance.
  - type: split-image
    content: |
      ## Per-account statements

      Each account - an attendee, an event, or a modifier - has its own
      statement page. Every transfer in or out is listed with what it
      changed, and the balance they add up to is shown above them.

      A booking paid for online is written down once, as one sale and one
      payment belonging to the same order, so the statement and every other
      page showing that figure agree.
    figure_src: /images/screenshots/summer-arts-fair-ledger.png
    figure_alt: A screenshot of the income statement for a Workshop listing, showing a £50 balance and one line, a booking worth £50
    figure_caption: 'One paid booking, written down once, on the statement for the listing it was paid to. <small><a href="https://github.com/chobbledotcom/tickets/blob/main/specs/payments/what-a-paid-booking-earned.feature">(src)</a></small>'
  - type: markdown
    content: |
      The same statement appears inline on the attendee edit page, so you
      can see an attendee's full payment history without leaving their
      record.

      ## Income and reconciliation

      Each event page shows an "Income & ledger" reconciliation. It explains
      how gross ticket sales relate to recognised income, how refunds reduce
      it, and how costs paid outside the checkout affect the net balance. The
      page shows the figures side by side and explains how refunds, manual
      income, and costs affect the net balance.

      ## Record cash and offline payments

      Not every payment comes through the checkout. You can manually add
      ledger entries to record cash, bank transfers, card machine takings,
      or door income. Each entry posts a transfer to the right account, with
      a timestamp for when it happened.

      You can also record costs paid for an event - venue hire, equipment,
      catering - so the ledger reflects costs as well as income.

      Manual entries you can record include:

      - Payments received outside the checkout (cash, bank transfer, card
        machine)
      - Extra amounts an attendee needs to pay (damage charges, late fees)
      - Waiving or reducing what an attendee owes
      - Income received outside the checkout for an event (door takings,
        invoices)
      - Costs paid for an event (venue hire, equipment)
      - Manual adjustments to modifier income

      Editing an entry changes its amount and time. Deleting requires typing
      the exact amount as confirmation, so a stray click cannot remove a
      record.
  - type: markdown
    content: |
      ## Invoices

      An invoice states what one booking still owes. You create it from the
      booking, check a preview and edit the text, and the site suggests the
      next invoice number. The site emails the customer a link to read it,
      and the link can also be copied and sent by hand.

      The invoice keeps the amount the booking owed on the day it was made,
      and turns Paid when the balance is settled. Invoices are switched on
      from the Features settings, and the built-in text has no separate tax
      line.
  - type: markdown
    content: |
      ## Example

      A folk club night sells £180 of tickets online, takes £45 in cash at
      the door and pays a £120 fee to the guest act. The treasurer records
      the cash as door income and the fee as a cost against that night's
      listing. The listing's statement then shows £225 of income, £120 of
      costs and a net balance of £105.

      ## Limits

      The ledger is a record of ticket money, not full accounting software.
      It records the tax on each booking but does not prepare or file VAT
      returns or annual accounts, connect to accounting packages or reconcile
      bank feeds. Payment-provider fees are charged by the provider and are
      not recorded unless you add them as a cost.

  - type: cta
    button:
      text: Get Started
      href: https://tix.chobble.com/listings
      variant: secondary
      size: lg
    content: |-
      ## Get started

      The ledger comes with every hosted site, at £50 a year or £5 a month.
name: Ledger
---
