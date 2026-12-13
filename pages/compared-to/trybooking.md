---
competitor_key: trybooking
title: TryBooking Alternative
meta_title: "TryBooking Alternative (Flat £50/yr) | Chobble"
meta_description: Compare Chobble Tickets and TryBooking UK on per-ticket fees, Stripe Connect, payouts, seating plans, attendee data, APIs and source licensing.
permalink: /compared-to/trybooking/
eleventyNavigation:
  key: vs TryBooking
  parent: Compared To
provider_facts:
  name: TryBooking
  kind: ticketing
  calculator_keys:
    - trybooking
    - trybooking_stripe
  last_reviewed: "2026-12-13"
  registration_country: united-kingdom
  ethical_basis:
    - not-documented
  per_ticket_platform_fee: percentage-plus-fixed
  managed_pricing: per-sale
  white_label: partial
  custom_domain: not-documented
  public_website: organiser-microsite
  self_hosting: not-offered
  source_code: proprietary
  agent_instructions: not-reviewed
  local_dev_runtime: not-reviewed
  local_dev_source: not-reviewed
  local_dev_reload: not-reviewed
  event_marketplace: built-in
  attendee_cross_marketing: none
  established: 2007
  public_api: read-only
  seating_plans: included
  summary: "A UK and Australian ticketing platform with seating plans, box office apps and no buyer marketing, charging 5% + 20p per paid ticket or 75p with your own Stripe."
  notes:
    established: "TryBooking Pty Ltd (ACN 126 987 915, ABN 71 126 987 915) has been active in Australia since 10 August 2007, registering the TRYBOOKING business name on 29 April 2008. TryBooking UK Limited (company 08559255) was incorporated on 6 June 2013, and TryBooking UK's About page says it has operated in the UK since 2014. Checked 13 December 2026."
    registration_country: "TryBooking UK Limited (company 08559255) is registered in England and Wales with its registered office at Ground Floor Suite 2, Station House, Station Road, Kendal LA9 6RY. It operates trybooking.com/uk/ and licenses the software, platform and trademark from TryBooking Pty Ltd (ACN 126 987 915), an Australian private company in Victoria. Checked 13 December 2026."
    ethical_basis: "TryBooking UK Limited is a private limited company and TryBooking Pty Ltd is an Australian private company. No charity registration, community interest company, B Corporation certification or co-operative structure is documented in the sources reviewed. Checked 13 December 2026."
    per_ticket_platform_fee: "On TryBooking UK's default gateway ('We handle payments'), paid tickets cost 5% processing plus 20p per ticket, VAT included, with card processing and PayPal included. Connecting your own Stripe account ('You handle payments') costs 75p per paid ticket, VAT included, plus Stripe's own processing fees (1.5% + 20p for standard UK cards). Free events carry no fee, and cash sales through TryBooking's Box Office incur the ticket fee (20p on the default gateway). Checked 13 December 2026."
    managed_pricing: "There is no setup cost, subscription or feature tier, and free events cost £0. TryBooking is paid from per-ticket fees on paid events: 5% + 20p via TryBooking's gateway, or 75p per ticket plus Stripe processing via Stripe Connect. Checked 13 December 2026."
    white_label: "Every account can customise event page colours, images and tickets, embed widgets, and share a White Label URL that removes the TryBooking header and logo. Event URLs and transactional emails remain on TryBooking's domain. Checked 13 December 2026."
    custom_domain: "Event pages, custom URLs, White Label URLs and the organiser Event Listing Page all run on trybooking.com addresses. No custom-domain option is documented in the pages reviewed. Checked 13 December 2026."
    public_website: "Each account gets one branded Event Listing Page showing its organisation description, hero image, social links and upcoming events on one URL, plus individual event booking pages and embeddable website widgets. No general content website or CMS is documented. Checked 13 December 2026."
    self_hosting: "TryBooking is a hosted service. No self-hosted edition is offered. Checked 13 December 2026."
    source_code: "The TryBooking software, platform and intellectual property belong to TryBooking Pty Ltd. No source code is published. Checked 13 December 2026."
    event_marketplace: "New events default to Public and appear in TryBooking's Explore Events search directory unless the organiser marks them Private. Checkout pages show only the organiser's own events, never competing organisers' listings. Checked 13 December 2026."
    attendee_cross_marketing: "TryBooking UK's privacy policy states it does not use customer personal information for direct marketing and limits customer messages to transactional booking emails. Its sub-processor list confirms no ticket-buyer data is shared with its email marketing tool Vero. Checked 13 December 2026."
    public_api: "TryBooking documents a read-only REST Reporting API (GET endpoints for account transactions, bookings, events, sessions, sections, seat status, fundraising, sales and scans) using Basic Auth API keys, plus outbound Notify URL webhooks. No write endpoints are documented. Checked 13 December 2026."
    seating_plans: "Interactive seating and table plans are included on every account with multi-section venues, UK venue templates, seat holds with access codes, accessible seats and automatic buffer seat blocking. Checked 13 December 2026."
feature_table:
  provider_link: "https://www.trybooking.com/uk/features"
  shared:
    - "Online ticket sales with card payments (Visa, Mastercard)"
    - "Apple Pay and Google Pay at checkout (via Stripe on Chobble Tickets)"
    - "Apple Wallet and Google Wallet passes"
    - "Free events with no per-ticket fee"
    - "Event capacity limits and multi-session dates"
    - "Multiple ticket types and promotional discount codes"
    - "Custom registration questions, including per-attendee written answers (one per order, per listing or per item on Chobble Tickets)"
    - "QR code door check-in with offline mode"
    - "Confirmation emails and event-update emails to ticket buyers"
    - "Embeddable booking widgets for an existing website"
    - "Role-based team accounts, including door-only scanner roles locked out of financial figures, settings and full admin attendee lists"
    - "Outbound webhooks on bookings (Notify URL on TryBooking; [webhooks](/features/webhooks/) on Chobble Tickets)"
    - "Full refunds processed from the admin dashboard"
    - "CSV export of attendee and sales reports"
  provider:
    - feature: "**Interactive seating and table plans**"
      detail: "Build multi-area theatre or tabled layouts, reuse UK venue templates, set access-coded seat holds, mark wheelchair spaces and automatically block 0 to 5 buffer seats beside each booking."
    - feature: "**Box Office app with Tap to Pay**"
      detail: "Free iOS and Android point-of-sale app for selling tickets, merchandise, food and drinks in person by contactless card or cash against live event inventory."
    - feature: "**Box Office Web and terminal hire**"
      detail: "Browser-based sales desk with EFTPOS card terminals hired from the UK team (tablets and printers are hired in Australia only) and ticket printing through Chrome to your own thermal or A4 printer."
    - feature: "**Native scanning app with time-based entry rules**"
      detail: "Dedicated iOS and Android scanning app with time-based check-in windows and QR-code volunteer login setup."
    - feature: "**Waitlists and high-traffic Waiting Room**"
      detail: "Collect details when an event sells out, email selected registrants when places open, and use an automatic or dedicated queue during traffic spikes."
    - feature: "**Partial refunds from the dashboard**"
      detail: "Refund a single ticket inside a multi-ticket booking or a partial amount directly inside TryBooking."
    - feature: "**One-way Xero accounting sync**"
      detail: "Posts paid ticket sales, refunds, event donations and gift certificate purchases straight to a connected Xero account with tracking codes at no extra platform charge (bank transfers stay manual)."
    - feature: "**PayPal checkout**"
      detail: "Available alongside card payments on TryBooking's default payment gateway (not available when using Stripe Connect)."
    - feature: "**Gift certificates**"
      detail: "Sell and redeem event gift certificates from the same TryBooking account."
    - feature: "**Conditional and optional custom-form fields**"
      detail: "Build forms with optional questions, date pickers, checkboxes, per-attendee dropdowns and conditional sub-questions based on earlier answers."
    - feature: "**UK phone, email and live chat support**"
      detail: "Staffed from Kendal, Cumbria, Monday to Friday from 9am to 5:30pm, for every account."
    - feature: "**Public Explore Events directory**"
      detail: "Public events appear in TryBooking's event search by default, with a per-event or account-wide switch to keep events private."
  chobble:
    - feature: "**[Open source](/features/open-source/)**"
      provider: "Proprietary"
      detail: "Full product source published under the AGPL-3.0-only licence, with no closed-source tier."
    - feature: "**[Self-hosting](/install/)**"
      provider: "Not offered"
      detail: "Run the identical software on your own infrastructure without a Chobble software fee."
    - feature: "**[Client-keyed encryption at rest](/features/encrypted/)**"
      provider: "Server-side AWS encryption"
      detail: "Attendee personal data and payment references are encrypted with AES-256-GCM under keys wrapped with RSA-OAEP; a database dump plus the environment key cannot decrypt records without a keyed credential."
    - feature: "**[Key-isolated editor role](/features/editors/)**"
      provider: "Not documented"
      detail: "Editors manage listings, groups and site pages while holding no data key, so attendee records stay undecryptable to them."
    - feature: "**[Flat hosting price](/features/no-per-ticket-fees/)**"
      provider: "Per-ticket fees"
      detail: "£50/year or £5/month, or £25/year or £2.50/month for charities, community groups, artists and musicians, with no per-ticket platform charge."
    - feature: "**[Custom domain](/features/custom-domain/)**"
      provider: "Not documented"
      detail: "Use your own web address for event pages and checkout at no extra cost, or use a free .tix.chobble.net subdomain."
    - feature: "**[White-label site, domain and email](/features/white-labelling/)**"
      provider: "Partial (White Label URL removes header/logo on trybooking.com)"
      detail: "No Chobble branding on the public site, custom domain included, and confirmation emails sent from your own domain."
    - feature: "**[Public website and CMS](/features/your-public-website/)**"
      provider: "Event Listing Page"
      detail: "A full website with homepage, arbitrary content pages, news posts and a spam-protected contact form (Botpoison included on managed hosting), edited in Markdown with [custom CSS](/features/customising-your-site/)."
    - feature: "**[Custom email providers](/features/email-providers/)**"
      provider: "Mailgun (US) managed by TryBooking"
      detail: "Send booking emails through your own Resend, Postmark, SendGrid or Mailgun (US or EU) account."
    - feature: "**[Liquid email templates](/features/email-templates/)**"
      provider: "Not documented"
      detail: "Edit the full wording and HTML layout of confirmation and notification emails."
    - feature: "**[SMS messages](/features/sms-messages/)**"
      provider: "Not documented"
      detail: "Two-way text messages with attendees through an Android SMS gateway relay."
    - feature: "**[Deposits, balance links and invoices](/features/deposits-and-balance-payments/)**"
      provider: "Not documented"
      detail: "Take a deposit at booking, email a self-service balance payment link or customisable invoice, and track what is owed."
    - feature: "**Recurring subscription tickets**"
      provider: "Not documented"
      detail: "Charge an upfront ticket price plus weekly, monthly or yearly recurring billing through Stripe."
    - feature: "**[Pay-what-you-want pricing](/features/stripe-and-square/)**"
      provider: "Not documented"
      detail: "Let buyers choose their own ticket price above a minimum you set."
    - feature: "**[Double-entry accounting ledger](/features/ledger/)**"
      provider: "Sales reports + Xero sync"
      detail: "Built-in ledger recording card payments, refunds, deposits, manual cash takings and event costs in one place."
    - feature: "**[RSS and ICS calendar feeds](/features/rss-and-calendar-feeds/)**"
      provider: "Not documented"
      detail: "Subscribable public event feeds for calendar apps and feed readers."
    - feature: "**[Read-write Admin API](/features/admin-api/)**"
      provider: "Read-only Reporting API"
      detail: "Authenticated API keys for creating, editing and deleting listings, groups, holidays, questions and site pages, plus reading, creating and updating bookings, alongside a [public JSON API](/features/public-api/)."
    - feature: "**[Square and SumUp](/features/stripe-and-square/)**"
      provider: "TryBooking Gateway or Stripe"
      detail: "Connect Square or SumUp as well as Stripe, with income paid straight to your chosen account."
    - feature: "**No fee on recorded cash bookings**"
      provider: "20p/ticket in Box Office (or 100% promo workaround)"
      detail: "[Manual attendees](/features/manual-attendees/) and offline cash entries in the [ledger](/features/ledger/) carry no Chobble charge."
    - feature: "**[Full database backups](/features/backups/) and [JSON event export](/features/catalogue-import-export/)**"
      provider: "CSV reports and read-only API"
      detail: "Download a complete database backup or export event configuration as versioned JSON to move between hosts."
    - feature: "**Community interest company**"
      provider: "Private limited company"
      detail: "Chobble CIC has an asset lock and no shareholders, so profits stay locked for community benefit."
blocks:
  - type: hero
    content: |-
      # Chobble Tickets vs TryBooking

      TryBooking UK is a self-service ticketing platform run from Kendal in Cumbria, widely used by UK schools, charities, community theatres and clubs. This page compares its fees, payment options, seating tools, data handling and ownership with Chobble Tickets.
  - type: markdown
    content: |
      ## Two approaches to community ticketing

      [TryBooking UK](https://www.trybooking.com/uk/) and Chobble Tickets both
      avoid feature paywalls and attendee marketing. Every TryBooking account
      gets the full feature set from day one, and TryBooking does not send
      promotional emails to ticket buyers.

      The split is in how each service is funded and who controls the software.
      TryBooking is proprietary software owned by Melbourne-based TryBooking
      Pty Ltd and operated in Britain by TryBooking UK Limited, funded by a
      fee on every paid ticket.

      Chobble Tickets is open source software published under the AGPL-3.0-only
      licence by Chobble CIC, a UK community interest company. The work of
      hosting an event site does not grow with ticket volume or ticket value,
      so Chobble charges a flat hosting fee instead of taking a share of each
      sale, and anyone can self-host the identical software for £0 in licence
      fees.
  - type: markdown
    content: |
      ## Pricing comparison

      [TryBooking UK](https://www.trybooking.com/uk/pricing) charges nothing for
      free events, with no setup fee, no monthly subscription and no published
      free-ticket cap. For paid events, it publishes two payment paths, and
      both quote VAT-inclusive fees.

      | Payment option | TryBooking fee (incl. VAT) | Payment processing | Payout timing |
      |---|---:|---|---|
      | TryBooking Gateway ("We handle payments") | 5% + 20p per paid ticket | Included (cards and PayPal) | Held by TryBooking until requested after event |
      | Connected Stripe account ("You handle payments") | 75p per paid ticket | Stripe separate (1.5% + 20p for standard UK cards) | Direct to your Stripe account from first sale |

      On the default gateway, the organiser pays the 5% processing fee and the
      buyer pays the 20p ticket fee unless the account's global fee setting is
      changed. Either fee can be absorbed by the organiser or passed on to the
      buyer.

      Connecting your own Stripe account removes the 5% charge and sends money
      straight to Stripe, but replaces it with a 75p ticket fee per paid
      ticket. TryBooking's Learning Centre notes two limits on that path:
      Stripe's own processing fees cannot be passed on to buyers through
      TryBooking's fee settings, and PayPal is unavailable at checkout.

      TryBooking UK publishes no separate charity or school discount on paid
      tickets; its charity and education pages quote the same 5% + 20p rate.
      Cash tickets sold through TryBooking's Box Office app or Box Office Web
      also incur the ticket fee (20p on the default gateway), deducted from
      raised revenue, though organisers can record offline bookings in the
      dashboard by creating a 100% discount code.

      When an organiser issues a full or partial refund through TryBooking's
      gateway, TryBooking reverses the 5% processing fee. The 20p ticket fee is
      non-refundable, and the Organiser Terms state that TryBooking's fees and
      charges are non-refundable to the extent permitted by law, including if an
      event is cancelled. On Chobble Tickets, the admin panel issues
      [full refunds](/features/refunds/) individually or in bulk (including any
      organiser-set booking fee), while partial refunds use the payment
      provider's dashboard and providers such as Stripe keep their original
      card processing fee.

      Chobble Tickets charges one prepaid managed-hosting fee: £50/year or
      £5/month, with [no per-ticket platform fee](/features/no-per-ticket-fees/).
      Charities, community groups, artists and musicians pay half, at £25/year
      or £2.50/month. Payment processing is charged separately by the
      organiser's own [Stripe, Square or SumUp account](/features/stripe-and-square/),
      and manual cash entries carry no Chobble charge.

      Chobble uses prepaid billing rather than storing cards for automatic
      renewal, so each term is bought by choice. If a prepaid term ends without
      renewal, the site enters read-only mode for 24 months with existing
      tickets, check-in and full exports still available and nothing owed for
      those months, after which the site and database are deleted.

      The calculator below compares TryBooking's default 5% + 20p gateway with
      Chobble Tickets using Stripe's published UK card rate of 1.5% + 20p per
      payment. TryBooking's 20p applies per ticket, whereas Stripe's 20p
      applies once per card payment, so multi-ticket orders widen the gap.
  - type: include
    file: price-comparator.html
  - type: markdown
    content: |
      ## Worked UK examples and crossover points

      Because TryBooking offers two UK payment paths, the cheaper TryBooking
      option depends on ticket price. Assuming one ticket per payment and
      Stripe's standard UK rate of 1.5% + 20p, TryBooking's own Stripe option
      (75p + 1.5% + 20p) costs less than its default gateway (5% + 20p) only
      above £21.43 a ticket.

      Two realistic UK events show how both TryBooking options compare with
      Chobble Tickets when families or groups buy more than one ticket per
      order.

      | Event example | TryBooking default (5% + 20p) | TryBooking own Stripe (75p + Stripe) | Chobble Tickets (£50/yr + Stripe) | Chobble community rate (£25/yr + Stripe) |
      |---|---:|---:|---:|---:|
      | School or community show: 300 tickets at £12 across 120 bookings (£3,600) | £240.00 | £303.00 | £128.00 | £103.00 |
      | Charity dinner: 150 tickets at £35 across 60 bookings (£5,250) | £292.50 | £203.25 | £140.75 | £115.75 |

      On single-ticket orders, the fixed 20p cancels out between TryBooking's
      default gateway and Stripe, leaving a 3.5 percentage point difference. At
      that gap, Chobble Tickets at £50/year crosses over at about £1,430 of
      annual paid ticket sales, or about £715 on the £25/year charity and
      community rate.

      Against TryBooking's own Stripe option, both platforms pay Stripe
      separately, so the comparison is 75p per paid ticket against Chobble's
      annual fee. That crosses over at 67 paid tickets a year on Chobble's
      standard rate, or 34 paid tickets on the community rate, at any ticket
      price.

      > "We've using Chobble Tickets for our parents association and it has been
      > very easy and quick to set up and for parents to buy tickets. We even
      > customised the appearance with the help of AI. It saves us per ticket
      > sale costs compared to the alternatives so there is more money for us to
      > donate."
      >
      > - Andrew Lindfield ([Google review](https://maps.app.goo.gl/sZmxqVCGUWUW49qa6); [more organiser reviews](/reviews/))
  - type: markdown
    content: |
      ## Payouts and booking capacity

      Under TryBooking's default gateway, ticket money is held in a segregated
      bank account separate from TryBooking UK Ltd's operating accounts. Once an
      organiser verifies a UK bank account via a small test deposit, they
      request a transfer after the event, and TryBooking's documentation quotes
      1 to 3 business days (or 2 to 3 working days on its selling page).

      Organisers can request funds before an event takes place, though
      TryBooking is not obliged to approve early release. Pre-event checks can
      take up to 7 days, and the Organiser Terms allow TryBooking to require a
      personal guarantee, cancellation insurance naming TryBooking or financial
      reports, while noting schools, charities and government bodies may be
      granted early release without those conditions at TryBooking's
      discretion.

      If funds are released early and an event is later cancelled, postponed or
      varied, TryBooking's Organiser Terms require the organiser to return all
      released funds within one business day on request. Connecting your own
      Stripe account avoids holding funds with TryBooking altogether, at the
      75p per-ticket fee.

      Chobble Tickets never holds ticket money under any setup. Payments go
      straight to the organiser's Stripe, Square or SumUp account as sales
      clear, following that payment provider's normal payout schedule.

      Capacity also works differently. On Chobble Tickets, starting a paid
      checkout does not hold or reserve places; capacity is consumed only when
      payment confirmation arrives, and if two confirmed payments race for the
      last place, the later order is refunded automatically.
  - type: markdown
    content: |
      ## Feature comparison

      TryBooking has a broader feature set for seated venues, on-site door
      sales and accounting links, while Chobble Tickets focuses on open source
      ownership, client-keyed encryption, custom domains, a built-in website
      and writeable developer tools. Every row below reflects what each
      provider's pages documented when checked on 13 December 2026; "Not
      documented" means the feature was not found on the pages checked.
  - type: include
    file: feature-table.html
  - type: markdown
    content: |
      ## Attendee data and privacy

      TryBooking UK's privacy position is stronger than that of most commercial
      ticketing marketplaces. Its privacy policy states that TryBooking UK Ltd
      acts as a data processor for event bookings, does not use ticket-buyer
      personal data for direct marketing, and restricts customer messages to
      transactional emails.

      Buyers do not have to create a TryBooking account to purchase tickets,
      and TryBooking's sub-processor page confirms that ticket-buyer details
      are not sent to Vero, the email marketing tool it uses for organiser
      communications. Primary UK hosting, databases and backups sit on Amazon
      Web Services in London with server-side encryption at rest and in
      transit.

      Several operational details still separate a hosted proprietary platform
      from Chobble Tickets. TryBooking UK retains customer personal data for
      four years from the transaction date and financial records for six years
      following the financial year. Its privacy policy also notes that personal
      information may reside in Australia, where the platform owner is based.

      TryBooking's sub-processor list names suppliers across the UK, EU, US and
      Australia. Those include Castle.io for fraud checks, Mailgun in the US
      for email delivery, Google Analytics and reCAPTCHA, and Microsoft Clarity
      for masked session analytics.

      Chobble Tickets does not collect attendee data for its own use and runs
      no attendee accounts or marketplace. Attendee personal details and
      payment references are encrypted so that even a database copy combined
      with the server's environment key cannot be read without a keyed login or
      API key, using [RSA-OAEP and AES-256-GCM encryption](/features/encrypted/).
      Content-only [editors](/features/editors/) hold no data key at all, and
      organisers who want booking emails routed inside Europe can pick Mailgun
      EU rather than US delivery or [self-host the software](/install/) on
      their own UK infrastructure.
  - type: markdown
    content: |
      ## When TryBooking might be the better choice

      - You run strictly free events and want a £0 hosted platform with no
        annual hosting fee
      - You need interactive reserved seating or tabled venue plans, seat holds
        with access codes, or reusable UK venue templates
      - You want a native mobile Box Office app with Tap to Pay, or a fixed
        browser desk with hired EFTPOS card terminals and Chrome ticket
        printing
      - You want a native iOS and Android scanning app with time-based entry
        rules and QR-code volunteer login setup, rather than browser-based
        [QR check-in](/features/qr-code-check-ins/) with scanner logins
      - You need partial refunds inside the ticketing dashboard, built-in
        waitlists, a high-traffic Waiting Room, Gift Certificates or PayPal
        checkout
      - You want automatic one-way transaction syncing into Xero
      - You prefer passing booking fees to buyers and sell less than about
        £1,430 of paid tickets a year (or £715 for a charity or community
        group)
      - You want UK telephone and live-chat support from a Kendal team on
        weekdays
  - type: markdown
    content: |
      ## When Chobble Tickets is the better choice

      - You sell more than about £1,430 of paid tickets a year (or £715 on the
        £25/year charity, community group, artist and musician rate), where flat
        hosting costs less than 5% + 20p
      - You want direct payouts to your own
        [Stripe, Square or SumUp account](/features/stripe-and-square/) without
        paying a 75p per-ticket fee
      - You want ticket pages on
        [your own custom domain](/features/custom-domain/) inside a
        [public website and CMS](/features/your-public-website/)
      - You want [client-keyed encryption](/features/encrypted/) so attendee
        records stay encrypted at rest without a keyed login or API key
      - You value [AGPL-3.0-only open source code](/features/open-source/),
        [full database backups](/features/backups/) and the option to
        [self-host](/install/)
      - You need a read-write [Admin API](/features/admin-api/),
        [custom email providers](/features/email-providers/),
        [Liquid email templates](/features/email-templates/),
        [SMS messages](/features/sms-messages/),
        [deposits and balance payments](/features/deposits-and-balance-payments/)
        or [calendar feeds](/features/rss-and-calendar-feeds/)
  - type: markdown
    content: |
      ## Who owns TryBooking?

      TryBooking UK is operated by TryBooking UK Limited, company number
      08559255, incorporated in England and Wales on 6 June 2013. Companies
      House lists a private limited company registered at Ground Floor Suite 2,
      Station House, Station Road, Kendal LA9 6RY. Its two active directors and
      persons with significant control are Joan Anderson Lind and Henry Justin
      Calvert, each holding more than 25% and up to 50% of shares and voting
      rights.

      Every TryBooking UK page footer records that the TryBooking trademark,
      software, platform and intellectual property rights are owned by
      TryBooking Pty Ltd (ACN 126 987 915, ABN 71 126 987 915) and used under
      licence. Australian Business Register records show TryBooking Pty Ltd as
      an Australian private company in Victoria active since 10 August 2007,
      with the TRYBOOKING business name registered on 29 April 2008.

      Chobble Tickets is built and run from Prestwich, Manchester by Stefan
      Burke, who previously worked on the Bandcamp payments team and spent ten
      years writing booking software at Bouncy Castle Network. It operates
      through Chobble CIC, company 17050113, a
      [community interest company](https://www.gov.uk/government/publications/community-interest-companies-introduction)
      with an asset lock and no shareholders, registered with the ICO under
      reference [ZC097497](https://ico.org.uk/ESDWebPages/Entry/ZC097497). The
      source code is published in full, so an organiser does not depend on
      Chobble to keep running the software.
  - type: markdown
    content: |
      ## Sources

      The TryBooking UK, Learning Centre, Developer API, Companies House,
      Australian Business Register, Stripe and Chobble pages below were checked
      on 13 December 2026. Fees and terms may change.

      - [TryBooking UK pricing](https://www.trybooking.com/uk/pricing) - 5% + 20p default gateway, 75p + Stripe Connect option, VAT-inclusive fees and free events
      - [TryBooking UK features](https://www.trybooking.com/uk/features) - all-features-included model, White Label URLs, seating, waitlists and FAQ
      - [TryBooking UK seating plans](https://www.trybooking.com/uk/features/seating-plans) - multi-area venue builder, templates, seat holds and automatic buffer blocking
      - [TryBooking UK Box Office app](https://www.trybooking.com/uk/features/box-office-app) - Tap to Pay, Box Office Web and terminal hire
      - [TryBooking UK Scanning app](https://www.trybooking.com/uk/features/scanning-app) - offline mode, time rules and volunteer QR logins
      - [TryBooking UK integrations](https://www.trybooking.com/uk/features/integrations) - Xero one-way sync, Stripe Connect, PayPal note and API overview
      - [TryBooking UK custom forms](https://www.trybooking.com/uk/features/custom-forms) - per-attendee questions and conditional logic
      - [TryBooking UK charities](https://www.trybooking.com/uk/industries/charities) and [education](https://www.trybooking.com/uk/industries/education) - standard 5% + 20p rate, donations, Wallet passes and eight user roles
      - [TryBooking UK About Us](https://www.trybooking.com/uk/about-us) and [TryBooking Australia About Us](https://www.trybooking.com/about-us) - Lake District UK team since 2014, Melbourne team and IP licensing notice
      - [TryBooking UK Support](https://www.trybooking.com/uk/support) - Visa, Mastercard, PayPal, Apple Pay, Google Pay, guest checkout and Apple/Google Wallet passes
      - [TryBooking UK Event Organiser Terms](https://www.trybooking.com/uk/legal/organiser-terms) - segregated bank account, early-release conditions, one-day return clause and non-refundable fee terms (updated 29 January 2026)
      - [TryBooking UK Privacy Policy](https://www.trybooking.com/uk/legal/privacy) and [Sub-processors](https://www.trybooking.com/uk/legal/subprocessors) - no buyer direct marketing, AWS London hosting, four-year retention, Australia transfer note, Kendal contact address and sub-processor list
      - [TryBooking Reporting API documentation](https://developer.trybooking.com/) - read-only GET endpoints and Notify URL webhook format
      - TryBooking Learning Centre: [Direct links and White Label URLs](https://learn.trybooking.com/en/articles/41819-direct-links-urls-for-your-event), [Private Events](https://learn.trybooking.com/en/articles/41821-private-events), [Event Listing Page](https://learn.trybooking.com/en/articles/41817-event-listing-page), [Passing on or absorbing fees](https://learn.trybooking.com/en/articles/41755-passing-on-or-absorbing-trybooking-fees), [Link to Stripe Connect](https://learn.trybooking.com/en/articles/41747-link-to-your-stripe-connect-account), [Connecting a bank account and accessing funds](https://learn.trybooking.com/en/articles/41751-connecting-a-bank-account-and-accessing-funds), [Refunding and voiding bookings](https://learn.trybooking.com/en/articles/41808-refunding-and-voiding-bookings), [Box Office App](https://learn.trybooking.com/en/articles/41790-box-office-app-au-nz-uk), [Box Office Web](https://learn.trybooking.com/en/articles/41789-box-office-web-au-uk-only), [Recording offline payments](https://learn.trybooking.com/en/articles/41813-recording-offline-payments-eg-cash-invoice-bank-transfer-etc), [Xero integration](https://learn.trybooking.com/en/articles/41732-xero-integration) and [Waiting Room](https://learn.trybooking.com/en/articles/71409-waiting-room)
      - [Companies House: TryBooking UK Limited](https://find-and-update.company-information.service.gov.uk/company/08559255) - company 08559255, incorporated 6 June 2013, directors and persons with significant control
      - [Australian Business Register: TryBooking Pty Ltd](https://abr.business.gov.au/ABN/View/71126987915) - ABN 71 126 987 915, ACN 126 987 915, active from 10 August 2007
      - [Stripe UK pricing](https://stripe.com/gb/pricing) - 1.5% + 20p for standard UK cards
      - Chobble Tickets [pricing](/pricing/), [features](/features/), [install guide](/install/) and [about page](/about/)
  - type: cta
    button:
      text: Get Started
      href: https://tix.chobble.com/listings
      variant: secondary
      size: lg
    content: |-
      ## Try Chobble Tickets

      Sign up for managed hosting at £50/year or £5/month (£25/year or £2.50/month for charities, community groups, artists and musicians), or self-host the source code with no Chobble licence fee.
name: vs TryBooking
---
