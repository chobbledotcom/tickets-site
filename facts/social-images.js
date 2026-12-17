export const AUDITED_TICKETS_COMMIT =
  "5c4194e7a3eb20712526769c8a1821525c94aa47";

export const SOCIAL_IMAGE_FACTS = {
  "activity-log": [
    {
      fact: "A listing has its own activity view, separate from the global one, holding what happened to that listing including a door check-in.",
      sources: [
        "../tickets/specs/attendees/checking-people-in-at-the-door.feature:28-36",
      ],
    },
    {
      fact: "Activity log rows store a time, message and optional attendee and listing links. They do not store the account that performed an action.",
      sources: [
        "../tickets/src/shared/db/activityLog.ts:49-56",
        "../tickets/src/shared/db/activityLog.ts:128-155",
        "../tickets/src/ui/templates/admin/activityLog.tsx:174-192",
      ],
    },
    {
      fact: "The global activity page shows the latest 200 entries, so it is a recent activity view rather than a record of every change.",
      sources: ["../tickets/src/features/admin/dashboard.ts:203-236"],
    },
  ],
  "admin-guide": [
    {
      fact: "The built-in FAQ guide covers the main admin sections and is served at a separate admin URL.",
      sources: [
        "../tickets/src/features/admin/guide.ts:20-37",
        "../tickets/src/ui/templates/admin/guide.tsx:40-52",
      ],
    },
    {
      fact: "Guide links on admin pages point to anchors on the guide page.",
      sources: [
        "../tickets/src/ui/templates/components/actions.tsx:188-197",
        "../tickets/src/ui/templates/components/actions.tsx:209-239",
      ],
    },
  ],
  "api-keys-list": [
    {
      fact: "An API key is returned once when it is made and never stored: the row keeps an HMAC index of the key and the name the owner gave it.",
      sources: [
        "../tickets/src/shared/db/api-keys.ts:80-101",
        "../tickets/src/shared/db/api-keys.ts:113-120",
        "../tickets/specs/servicing/letting-another-system-in.feature:12-23",
      ],
    },
    {
      fact: "A request carrying a key is served as the owner, and one carrying nothing or an unknown key is refused as unauthorised.",
      sources: [
        "../tickets/src/shared/db/api-keys.ts:103-111",
        "../tickets/specs/servicing/letting-another-system-in.feature:25-58",
      ],
    },
  ],
  "attendee-csv-export": [
    {
      fact: "A listing attendee tab offers a CSV export, and a day-based booking's export uses the days that booking holds.",
      sources: [
        "../tickets/specs/attendees/downloading-the-attendee-list.feature:5-42",
        "../tickets/src/ui/templates/admin/listings/attendees.tsx:219-256",
      ],
    },
  ],
  "backup-restore": [
    {
      fact: "Restoring a saved backup brings its listings and bookings back, including the attendee names and email addresses they contain.",
      sources: [
        "../tickets/specs/records/backup-and-restore.feature:5-26",
      ],
    },
  ],
  "attendee-statuses": [
    {
      fact: "Owners can create, reorder and assign custom statuses to attendee records.",
      sources: [
        "../tickets/src/shared/db/attendee-statuses.ts:26-47",
        "../tickets/src/features/admin/settings-statuses.ts:85-141",
        "../tickets/src/shared/db/attendees/update.ts:38-58",
      ],
    },
    {
      fact: "Status belongs to the attendee record, not to each individual listing line in an order.",
      sources: [
        "../tickets/src/shared/db/migrations/schema/tables-attendees.ts:28-90",
      ],
    },
  ],
  "bulk-email": [
    {
      fact: "Bulk email targets one attendee, one listing's attendees, or a built-in audience of active, upcoming or all attendees.",
      sources: [
        "../tickets/src/shared/bulk-email-targets.ts:31-109",
        "../tickets/src/shared/bulk-email-targets.ts:284-305",
      ],
    },
    {
      fact: "The provider flow saves a draft and shows a preview before sending.",
      sources: [
        "../tickets/src/features/admin/bulk-email.ts:278-321",
        "../tickets/src/ui/templates/admin/bulk-email.tsx:353-426",
      ],
    },
  ],
  "catalogue-import": [
    {
      fact: "Catalogue transfer exports and imports one listing or one group as JSON, not a whole catalogue at once.",
      sources: [
        "../tickets/src/features/admin/catalog-transfer/schema.ts:245-270",
        "../tickets/src/features/admin/catalog-transfer/routes.ts:79-101",
      ],
    },
    {
      fact: "Prices and named relationships are included, but referenced listings and groups must already exist on the destination site.",
      sources: [
        "../tickets/src/features/admin/catalog-transfer/import.ts:96-127",
        "../tickets/src/features/admin/catalog-transfer/import.ts:353-370",
        "../tickets/src/features/admin/catalog-transfer/import.ts:455-479",
      ],
    },
  ],
  "charity-events": [
    {
      fact: "A public group page can sell adult and child listings together in one checkout.",
      sources: [
        "../tickets/src/features/public/groups.ts:19-60",
        "../tickets/src/features/public/groups.ts:98-110",
      ],
    },
    {
      fact: "The app creates payment checkouts with the organiser's provider credentials and does not add a Chobble platform-fee transfer.",
      sources: [
        "../tickets/src/shared/stripe/runtime.ts:70-88",
        "../tickets/src/shared/stripe/client.ts:49-60",
        "../tickets/src/shared/square.ts:366-409",
      ],
    },
  ],
  "confirmation-email-template-editor": [
    {
      fact: "Owners can edit the confirmation subject, HTML body and plain-text body.",
      sources: [
        "../tickets/src/ui/templates/components/email-template-fields.tsx:16-79",
        "../tickets/src/features/admin/settings-email-templates.ts:24-65",
      ],
    },
    {
      fact: "Confirmation templates receive selected attendee details, order entries and a ticket URL.",
      sources: [
        "../tickets/src/shared/email-renderer.ts:53-116",
        "../tickets/src/shared/email-renderer.ts:271-280",
      ],
    },
  ],
  "custom-questions": [
    {
      fact: "Checkout questions support radio, select and free-text answers.",
      sources: [
        "../tickets/src/shared/db/question-types.ts:16-36",
        "../tickets/src/ui/templates/components/question-controls.tsx:33-80",
      ],
    },
    {
      fact: "Answers appear in admin attendee views and CSV exports, but the outgoing registration webhook payload does not contain them.",
      sources: [
        "../tickets/src/shared/columns/attendee-columns.ts:108-165",
        "../tickets/src/features/admin/attendees-csv.ts:101-121",
        "../tickets/src/shared/webhook.ts:40-64",
        "../tickets/src/shared/webhook.ts:177-220",
      ],
    },
  ],
  "custom-questions-admin-answers": [
    {
      fact: "Per-listing and per-item free-text answers are decrypted for keyed admin sessions and displayed against each booking line and item on the customer detail page.",
      sources: [
        "../tickets/src/ui/templates/admin/attendee-detail.tsx:309-321",
        "../tickets/src/shared/db/questions/line-answers.ts:108-115",
      ],
    },
  ],
  "custom-questions-admin-setup": [
    {
      fact: "Free-text questions can be created with answer level set to one per order, one per listing or one per item, while choice questions always ask once per order.",
      sources: [
        "../tickets/src/shared/db/question-types.ts:28-54",
        "../tickets/src/features/admin/settings/questions/forms.ts:55-68",
      ],
    },
  ],
  "custom-questions-per-item": [
    {
      fact: "A free-text question set to one per item renders a separate required input for every ticket or item selected on its assigned listing.",
      sources: [
        "../tickets/src/ui/templates/public/reservations/line-questions.tsx:245-284",
        "../tickets/specs/catalogue/asking-buyers-a-question.feature:81-95",
      ],
    },
    {
      fact: "Pending paid checkout orders and custom question answers are sealed under a per-checkout key wrapped with a token held by the payment provider, never stored unencrypted in the database.",
      sources: [
        "../tickets/src/shared/db/checkout-bundles.ts:1-54",
        "../tickets/src/shared/db/sumup-checkouts.ts:1-58",
        "../tickets/src/shared/crypto/token-seal.ts:35-64",
      ],
    },
  ],
  "daily-events": [
    {
      fact: "Daily listings calculate capacity for each occupied date.",
      sources: [
        "../tickets/src/shared/capacity-rules.ts:45-47",
        "../tickets/src/shared/db/attendees/capacity/remaining.ts:63-105",
      ],
    },
    {
      fact: "The admin calendar loads attendees for a selected date and shows remaining capacity.",
      sources: [
        "../tickets/src/features/admin/calendar.ts:278-355",
        "../tickets/src/ui/templates/admin/availability-checker.tsx:42-71",
      ],
    },
  ],
  "delivery-postcode-lookup": [
    {
      fact: "The booking form's address field carries a postcode search panel when a lookup provider is configured, and choosing a result fills the address box, which stays editable.",
      sources: [
        "../tickets/src/ui/templates/components/address-lookup.tsx:42-75",
        "../tickets/src/ui/client/admin/address-lookup.ts:130-144",
      ],
    },
    {
      fact: "Postcode searches go to a same-origin endpoint that proxies the configured provider, so the provider API key never reaches the browser.",
      sources: [
        "../tickets/src/features/public/address-lookup.ts:1-11",
        "../tickets/src/features/public/address-lookup.ts:35-63",
      ],
    },
  ],
  "deposits-and-balance-payments": [
    {
      fact: "A reservation status can charge a percentage, fixed order amount or per-item deposit.",
      sources: [
        "../tickets/src/shared/reservation-amount.ts:4-13",
        "../tickets/src/shared/reservation-amount.ts:95-112",
      ],
    },
    {
      fact: "A signed payment page shows and collects the live outstanding balance when a payment provider is configured.",
      sources: [
        "../tickets/src/features/public/balance.ts:32-115",
        "../tickets/src/ui/templates/public/balance.tsx:33-51",
      ],
    },
  ],
  "duplicate-event": [
    {
      fact: "The duplicate-group form previews the original and replacement name and date for every listing before submission.",
      sources: [
        "../tickets/src/ui/templates/admin/bulk-actions.tsx:174-189",
        "../tickets/src/ui/templates/admin/bulk-actions.tsx:192-304",
        "../tickets/src/ui/client/admin/duplicate-preview.ts:18-63",
      ],
    },
    {
      fact: "Group duplication applies one literal name replacement and one date offset to every cloned listing.",
      sources: [
        "../tickets/src/features/admin/bulk-actions.ts:179-220",
        "../tickets/src/shared/bulk-replace.ts:39-83",
      ],
    },
  ],
  "equipment-hire": [
    {
      fact: "A daily listing can let customers choose a start date and one of the priced day counts published by the organiser.",
      sources: [
        "../tickets/src/ui/templates/public/reservations/controls.ts:17-70",
        "../tickets/src/shared/booking/price-tree.ts:114-122",
      ],
    },
  ],
  "editor-listings-without-takings": [
    {
      fact: "The editor listing table includes name, description, status, attendee count, ticket count and created date, but not revenue, cost or profit.",
      sources: [
        "../tickets/src/ui/templates/admin/listing-table.tsx:167-187",
        "../tickets/specs/servicing/what-an-editor-can-do.feature:5-28",
      ],
    },
  ],
  "grassroots-venue-door-list": [
    {
      fact: "An organiser can add a booking for someone who rang up or paid in cash, and it holds the same days as one made through the site.",
      sources: [
        "../tickets/specs/bookings/adding-a-booking-by-hand.feature:5-8",
      ],
    },
    {
      fact: "A listing's admin page has an attendees tab listing its bookings.",
      sources: ["../tickets/src/features/admin/listing-page.ts:173-177"],
    },
  ],
  "group-bulk-actions": [
    {
      fact: "A group can be duplicated with renamed listings and a date offset applied to the copies.",
      sources: ["../tickets/src/features/admin/bulk-actions.ts:179-220"],
    },
    {
      fact: "Deactivation and reactivation are separate actions that change the active flag for all listings in a group.",
      sources: [
        "../tickets/src/features/admin/bulk-actions.ts:103-152",
        "../tickets/src/shared/db/groups.ts:900-914",
      ],
    },
  ],
  "image-library": [
    {
      fact: "An uploaded image carries a name and alt text, and the admin library lists a thumbnail, the name and the alt text for each image.",
      sources: ["../tickets/src/ui/templates/admin/images.tsx:60-94"],
    },
    {
      fact: "A listing's Images tab links any library image to that listing and uploads a new one without leaving the tab.",
      sources: ["../tickets/src/features/admin/item-images.ts:98-123"],
    },
  ],
  groups: [
    {
      fact: "A public group page places several listings in one booking form.",
      sources: [
        "../tickets/src/features/public/groups.ts:19-60",
        "../tickets/src/features/public/groups.ts:98-110",
      ],
    },
    {
      fact: "A group can have an optional shared capacity across its member listings.",
      sources: [
        "../tickets/src/ui/templates/fields/group.ts:24-31",
        "../tickets/src/shared/db/attendees/capacity/groups.ts:40-89",
      ],
    },
  ],
  "industry-beer-festival": [
    {
      fact: "One public form carries a quantity for each listing, and a single submission prepares one payment for the combined selection.",
      sources: [
        "../tickets/src/features/public/ticket-form.ts:141-158",
        "../tickets/src/features/public/ticket-submit/prepare.ts:79-140",
      ],
    },
  ],
  "industry-catering": [
    {
      fact: "A booking form can collect a required address and required free-text dietary answers.",
      sources: [
        "../tickets/src/ui/templates/fields/ticket.ts:91-100",
        "../tickets/src/ui/templates/components/question-controls.tsx:39-50",
        "../tickets/src/shared/db/questions/parsing.ts:77-96",
      ],
    },
    {
      fact: "Optional paid modifiers are priced in the same order as the listing.",
      sources: [
        "../tickets/src/ui/templates/public/reservations/form.tsx:95-119",
        "../tickets/src/features/public/ticket-form.ts:173-189",
      ],
    },
  ],
  "industry-childrens-entertainer": [
    {
      fact: "The total selected child quantity must equal the parent quantity, so each party-package unit requires one entertainer unit.",
      sources: [
        "../tickets/src/shared/booking/fold-tree.ts:161-217",
        "../tickets/src/ui/templates/public/reservations/child-block.ts:187-210",
      ],
    },
  ],
  "industry-class-reunion": [
    {
      fact: "Multiple-choice questions ask once per order, while free-text questions can ask once per order, once per listing or once per item.",
      sources: [
        "../tickets/src/shared/db/question-types.ts:28-54",
        "../tickets/src/ui/templates/public/reservations/line-questions.tsx:245-284",
      ],
    },
    {
      fact: "Checkout can require a choice answer and a free-text answer before payment preparation.",
      sources: [
        "../tickets/src/ui/templates/components/question-controls.tsx:39-79",
        "../tickets/src/features/public/ticket-submit/prepare.ts:125-178",
      ],
    },
  ],
  "industry-comedy-club": [
    {
      fact: "Daily listings offer dates derived from notice, future-window, weekday and holiday rules.",
      sources: [
        "../tickets/src/shared/dates.ts:122-204",
        "../tickets/src/ui/templates/public/reservations/controls.ts:17-42",
      ],
    },
  ],
  "industry-convention": [
    {
      fact: "Capacity is set per listing, so each day's ticket keeps its own limit while booking through one form.",
      sources: [
        "../tickets/src/ui/templates/fields/listing.ts:140-147",
        "../tickets/src/features/public/ticket-form.ts:141-158",
      ],
    },
  ],
  "industry-folk-club": [
    {
      fact: "A listing money statement combines gross sales, outside income, refunds, outside costs and net balance.",
      sources: [
        "../tickets/src/features/admin/ledger/page.ts:83-128",
        "../tickets/src/shared/accounting/listing-money-totals.ts:39-116",
      ],
    },
  ],
  "industry-guided-tour": [
    {
      fact: "Daily listings offer departure dates from weekday, notice and future-window rules.",
      sources: [
        "../tickets/src/shared/dates.ts:122-204",
        "../tickets/src/ui/templates/public/reservations/controls.ts:17-42",
      ],
    },
    {
      fact: "Checkout can require a choice answer before payment preparation.",
      sources: [
        "../tickets/src/ui/templates/components/question-controls.tsx:39-79",
        "../tickets/src/features/public/ticket-submit/prepare.ts:125-178",
      ],
    },
  ],
  "industry-personal-stylist": [
    {
      fact: "Daily listings offer dates derived from notice, future-window, weekday and holiday rules.",
      sources: [
        "../tickets/src/shared/dates.ts:122-204",
        "../tickets/src/ui/templates/public/reservations/controls.ts:17-42",
      ],
    },
    {
      fact: "Checkout can require a choice answer and a free-text preference answer before payment preparation.",
      sources: [
        "../tickets/src/ui/templates/components/question-controls.tsx:39-79",
        "../tickets/src/features/public/ticket-submit/prepare.ts:125-178",
      ],
    },
  ],
  "industry-personal-trainer": [
    {
      fact: "Listing capacity can be one for an individual session or higher for a group session, and daily capacity is checked per date.",
      sources: [
        "../tickets/src/ui/templates/fields/listing.ts:140-147",
        "../tickets/src/shared/db/attendees/capacity/remaining.ts:63-105",
      ],
    },
    {
      fact: "A paid booking creates an online provider checkout when payments are configured.",
      sources: [
        "../tickets/src/features/public/ticket-submit.ts:151-199",
        "../tickets/src/features/public/ticket-payment.ts:126-175",
      ],
    },
  ],
  "industry-scare-attraction": [
    {
      fact: "The admin calendar's availability table lists each bookable listing for a date with its remaining and total places.",
      sources: [
        "../tickets/src/ui/templates/admin/availability-checker.tsx:24-70",
      ],
    },
  ],
  "industry-skip-hire": [
    {
      fact: "Only configured, priced day counts appear in the public duration selector.",
      sources: [
        "../tickets/src/shared/types.ts:280-309",
        "../tickets/src/ui/templates/public/reservations/controls.ts:44-70",
      ],
    },
    {
      fact: "A confirmed paid booking uses capacity across every occupied day.",
      sources: [
        "../tickets/src/shared/db/capacity.ts:276-309",
        "../tickets/src/shared/db/attendees/capacity/remaining.ts:91-104",
      ],
    },
  ],
  "industry-venue-hire": [
    {
      fact: "Submitting a paid booking checks the chosen span but reserves nothing; capacity is used after payment confirmation.",
      sources: [
        "../tickets/src/features/public/ticket-payment.ts:540-555",
        "../tickets/src/shared/dates.ts:122-204",
        "../tickets/src/features/public/ticket-submit/paths.ts:53-75",
      ],
    },
    {
      fact: "Customers can choose a published one-day or multi-day option with its configured total price.",
      sources: [
        "../tickets/src/shared/types.ts:280-309",
        "../tickets/src/ui/templates/public/reservations/controls.ts:44-70",
      ],
    },
  ],
  "industry-village-fete": [
    {
      fact: "A listing money statement combines gross sales, outside income, refunds, outside costs and the net balance.",
      sources: [
        "../tickets/src/features/admin/ledger/page.ts:83-128",
        "../tickets/src/shared/accounting/listing-money-totals.ts:39-116",
      ],
    },
  ],
  ledger: [
    {
      fact: "The double-entry ledger records booking income, offline payments, refunds, costs and attendee balances.",
      sources: [
        "../tickets/src/shared/db/migrations/schema/tables-content.ts:89-119",
        "../tickets/src/shared/accounting/kinds.ts:21-30",
        "../tickets/src/shared/accounting/manual-entries.ts:98-142",
        "../tickets/src/shared/accounting/queries.ts:170-226",
      ],
    },
  ],
  "listing-management": [
    {
      fact: "The listing form includes date, location, capacity and price fields and supports later editing.",
      sources: [
        "../tickets/src/ui/templates/fields/listing.ts:124-147",
        "../tickets/src/ui/templates/fields/listing.ts:201-211",
        "../tickets/src/ui/templates/admin/listings/edit-panel.tsx:145-187",
      ],
    },
  ],
  "mailgun-eu-settings": [
    {
      fact: "Mailgun is offered as separate EU and US provider choices, selected on the advanced settings page.",
      sources: [
        "../tickets/src/shared/email.ts:203-212",
        "../tickets/src/shared/email.ts:280-281",
        "../tickets/src/ui/templates/admin/settings/email.tsx:31-47",
      ],
    },
    {
      fact: "The email API key is saved as a masked secret and the sender address is set by the owner.",
      sources: [
        "../tickets/src/features/admin/settings-email.ts:32-54",
        "../tickets/src/ui/templates/admin/settings/email.tsx:48-60",
      ],
    },
  ],
  logistics: [
    {
      fact: "Drop-off and collection legs can have separate agent and time assignments.",
      sources: [
        "../tickets/src/features/admin/attendee-logistics.ts:79-154",
        "../tickets/src/shared/db/logistics.ts:1-28",
      ],
    },
    {
      fact: "Assigned users see a run sheet and can mark each leg done.",
      sources: [
        "../tickets/src/ui/templates/admin/deliveries.tsx:59-173",
        "../tickets/src/shared/db/logistics.ts:275-309",
      ],
    },
  ],
  "manual-attendees": [
    {
      fact: "Each person has a record counting their online bookings, the bookings staff added for them, their visits and how often they have been in touch.",
      sources: [
        "../tickets/src/ui/templates/admin/contact-history.tsx:56-100",
        "../tickets/specs/attendees/the-record-kept-about-someone.feature:12-24",
      ],
    },
    {
      fact: "The record is filed under a one-way code made from the email address, and carries a private note only the organiser reads.",
      sources: [
        "../tickets/src/shared/db/contact-preferences.ts:55-56",
        "../tickets/specs/attendees/the-record-kept-about-someone.feature:5-11",
      ],
    },
    {
      fact: "Staff can add attendee records through the admin area, and they appear alongside online bookings.",
      sources: [
        "../tickets/src/features/admin/attendee-form-routes.ts:104-127",
        "../tickets/src/features/admin/attendees-list.ts:100-130",
      ],
    },
  ],
  "moonlight-cinema-dark-checkout": [
    {
      fact: "The global theme setting accepts light or dark and applies through the shared layout used by public, booking and ticket pages.",
      sources: [
        "../tickets/src/ui/templates/admin/settings/theme.tsx:13-27",
        "../tickets/src/ui/templates/layout.tsx:39-58",
        "../tickets/src/ui/templates/public/reservations/ticket-page.tsx:185-233",
        "../tickets/src/ui/templates/tickets.tsx:329-358",
      ],
    },
  ],
  "multi-day-hire": [
    {
      fact: "A daily listing can carry a booking duration in days, and one booking holds every day it covers, including the middle and last.",
      sources: [
        "../tickets/specs/bookings/booking-several-days.feature:5-23",
      ],
    },
    {
      fact: "The duration is shown on the listing's own admin page, so it can be read without opening the edit form.",
      sources: [
        "../tickets/specs/bookings/changing-how-long-a-stay-lasts.feature:13-25",
      ],
    },
    {
      fact: "A paid checkout does not hold a place. Capacity is used when the payment confirmation arrives, so two customers can both reach the payment page for the last one.",
      sources: [
        "../tickets/specs/payments/capacity-after-payment.feature:5-16",
      ],
    },
  ],
  "named-admin-api-key": [
    {
      fact: "A new API key is shown once on its creation page; afterwards the list shows its name with created and last-used dates.",
      sources: [
        "../tickets/src/features/admin/api-keys.ts:65-81",
        "../tickets/src/ui/templates/admin/api-keys.tsx:56-65",
      ],
    },
    {
      fact: "A request carrying the key is served as the owner and can create listings through the admin API.",
      sources: [
        "../tickets/src/shared/db/api-keys.ts:103-111",
        "../tickets/src/features/admin/api.ts:73-92",
      ],
    },
  ],
  "oakfield-public-website": [
    {
      fact: "A site page is served at the address its owner chose as soon as it is saved, with no separate publish step, and is readable by somebody who is not signed in.",
      sources: [
        "../tickets/src/features/public/site-page.ts:1-30",
        "../tickets/src/shared/db/site-pages.ts:38-80",
        "../tickets/specs/servicing/writing-the-pages-people-read.feature:12-25",
      ],
    },
    {
      fact: "The public listings page displays active listing names, dates, locations, descriptions and booking links.",
      sources: [
        "../tickets/src/ui/templates/public/homepage.tsx:183-220",
        "../tickets/src/ui/templates/public/homepage.tsx:313-334",
      ],
    },
    {
      fact: "Public navigation includes Home and Listings and can include organiser pages, News and Contact when configured.",
      sources: [
        "../tickets/src/ui/templates/public/shared.tsx:56-97",
      ],
    },
  ],
  "free-headcount-no-money": [
    {
      fact: "A listing priced at zero takes a booking without recording any money against it, and records no booking fee even when the site has one configured.",
      sources: [
        "../tickets/specs/payments/free-bookings.feature:10-17",
        "../tickets/test/specs/steps/money-actions.ts:69-84",
      ],
    },
    {
      fact: "The booking still counts against the listing's capacity, so the listing page shows the places taken and the places left.",
      sources: [
        "../tickets/src/features/admin/listing-page-data.ts:169-215",
      ],
    },
  ],
  "maintenance-cost-on-a-room": [
    {
      fact: "A service event reserves capacity on the listings it holds without creating a customer ticket.",
      sources: [
        "../tickets/specs/servicing/hold-and-cost.feature:11-19",
      ],
    },
    {
      fact: "An organiser can record a cost against a service event, and it is refused unless the service event holds the listing the cost names.",
      sources: [
        "../tickets/specs/servicing/hold-and-cost.feature:41-49",
        "../tickets/src/features/admin/servicing.tsx:150-166",
      ],
    },
    {
      fact: "The cost is posted against the listing's cost account, so it reaches that listing's money record.",
      sources: [
        "../tickets/src/shared/db/attendees/servicing.ts:590-602",
        "../tickets/src/shared/db/attendees/servicing.ts:658-700",
      ],
    },
  ],
  "one-days-audience": [
    {
      fact: "A bulk email can be aimed at one day of a listing booked by the day, and the compose page names the listing and that day as its recipients.",
      sources: [
        "../tickets/specs/attendees/writing-to-the-people-who-booked.feature:111-128",
        "../tickets/src/shared/bulk-email-targets/listings.ts:96-118",
      ],
    },
    {
      fact: "The day's recipients are the people whose booking covers that day, found with the same half-open overlap predicate the capacity checks use, so a stay booked across several days answers to each of them.",
      sources: [
        "../tickets/src/shared/db/attendees/queries.ts:290-309",
        "../tickets/src/shared/db/capacity.ts:33-46",
      ],
    },
    {
      fact: "Addressing the listing itself still reaches every day, so the day is an extra way to choose rather than a replacement.",
      sources: [
        "../tickets/specs/attendees/writing-to-the-people-who-booked.feature:130-139",
      ],
    },
  ],
  "order-widget": [
    {
      fact: "The external order script turns eligible listing links into add-to-cart controls and displays a floating cart.",
      sources: [
        "../tickets/src/ui/client/order.ts:279-365",
        "../tickets/src/ui/client/order.ts:420-439",
        "../tickets/src/ui/client/order.ts:464-505",
      ],
    },
  ],
  packages: [
    {
      fact: "A package is a group sold as one bundle, with a per-unit price and fixed quantity for each member.",
      sources: [
        "../tickets/src/locales/en/guide-listings.json:98-103",
        "../tickets/src/ui/templates/admin/groups/form.tsx:89-134",
      ],
    },
    {
      fact: "The package total is computed from member prices and quantities, and the customer chooses a package count in one checkout.",
      sources: [
        "../tickets/src/shared/booking/price-tree.ts:235-254",
        "../tickets/src/features/public/ticket-submit/parse.ts:201-244",
      ],
    },
  ],
  "parent-child-listings": [
    {
      fact: "For each parent unit, child quantities must total one unit from the configured child set.",
      sources: [
        "../tickets/src/locales/en/guide-listings.json:84-87",
        "../tickets/src/ui/client/admin/child-selection.ts:51-68",
      ],
    },
    {
      fact: "A sole bookable child is added automatically.",
      sources: [
        "../tickets/src/ui/templates/public/reservations/child-block.ts:203-247",
      ],
    },
  ],
  "payment-provider-choice": [
    {
      fact: "An organiser selects one payment provider from Stripe, Square and SumUp, or disables payments.",
      sources: [
        "../tickets/src/ui/templates/admin/settings/payment.tsx:28-56",
      ],
    },
    {
      fact: "Switching the selected payment provider retains saved credentials for the other providers without using them.",
      sources: [
        "../tickets/src/locales/en/settings.json:18",
        "../tickets/src/ui/templates/admin/settings/payment.tsx:184-240",
        "../tickets/src/ui/templates/admin/settings/payment.tsx:302-320",
      ],
    },
  ],
  "place-lost-while-paying": [
    {
      fact: "A paid checkout does not hold a place. Capacity is used when the payment confirmation arrives, so two customers can both reach the payment page for the last one.",
      sources: [
        "../tickets/specs/payments/capacity-after-payment.feature:5-16",
      ],
    },
    {
      fact: "The confirmation that arrives second keeps the customer at quantity 0, refunds the payment once, and writes the reason against the booking.",
      sources: [
        "../tickets/specs/payments/capacity-after-payment.feature:18-30",
      ],
    },
  ],
  "promo-codes-and-add-ons": [
    {
      fact: "An add-on marked as sellable on its own gets its own page and its own place in the list of what is for sale, and is not described as an add-on there.",
      sources: [
        "../tickets/specs/bookings/add-ons-sold-on-their-own.feature:24-38",
      ],
    },
    {
      fact: "Code-triggered and optional price modifiers are resolved in the same order pricing pass.",
      sources: [
        "../tickets/src/shared/price-modifier.ts:27-41",
        "../tickets/src/features/public/ticket-submit/pricing.ts:102-130",
      ],
    },
  ],
  "qr-code-check-ins": [
    {
      fact: "A phone camera scan checks in the booking line and its full quantity for the current listing.",
      sources: [
        "../tickets/src/ui/client/scanner.js:284-297",
        "../tickets/src/features/admin/scanner.ts:125-136",
      ],
    },
    {
      fact: "Scanner results include checked in, already checked in, refunded, wrong listing and ticket not found. Immediate reads of the same token are suppressed for five seconds.",
      sources: [
        "../tickets/src/features/admin/scanner.ts:94-167",
        "../tickets/src/ui/client/scanner.js:142-169",
      ],
    },
    {
      fact: "When a ticket cannot be read, the organiser can pick the person from a list. That list holds only the people still to arrive.",
      sources: [
        "../tickets/specs/attendees/checking-people-in-at-the-door.feature:103-124",
      ],
    },
  ],
  "record-put-right": [
    {
      fact: "The counts a contact record holds and the private note kept against it can both be corrected by the organiser, and what they save is what the record then reports.",
      sources: [
        "../tickets/specs/attendees/the-record-kept-about-someone.feature:38-48",
      ],
    },
    {
      fact: "The record is filed under a one-way code made from the email address, and carries a private note only the organiser reads.",
      sources: [
        "../tickets/src/shared/db/contact-preferences.ts:55-56",
        "../tickets/specs/attendees/the-record-kept-about-someone.feature:5-11",
      ],
    },
  ],
  "attendee-form": [
    {
      fact: "You can enter a booking yourself. The customer then appears on the attendee list for the listing you chose.",
      sources: [
        "../tickets/specs/attendees/adding-a-customer.feature:17-21",
      ],
    },
  ],
  "attendee-record": [
    {
      fact: "When an organiser adds Alice Hart to Pottery, her name appears on the attendee list. Her record shows the booking alongside her contact details.",
      sources: [
        "../tickets/specs/attendees/adding-a-customer.feature:17-21",
      ],
    },
  ],
  "day-pass-form": [
    {
      fact: "The day pass starts with every weekday selected and bookings from one to 90 days ahead.",
      sources: [
        "../tickets/specs/catalogue/each-listing-type-has-a-guide.feature:29-33",
        "../tickets/src/ui/templates/admin/listings/form-sections.tsx:46-60",
      ],
    },
  ],
  "day-pass-page": [
    {
      fact: "A day pass has its own booking page. The form asks for the visit date and how many passes the visitor wants.",
      sources: [
        "../tickets/specs/catalogue/each-listing-type-has-a-guide.feature:29-33",
      ],
    },
  ],
  "donation-form": [
    {
      fact: "A donation listing allows a higher payment and the pricing form has a maximum price for that choice.",
      sources: [
        "../tickets/specs/catalogue/each-listing-type-has-a-guide.feature:53-57",
        "../tickets/src/ui/templates/admin/listings/form-sections.tsx:59-62",
        "../tickets/src/ui/templates/fields/listing.ts:367-377",
        "../tickets/src/ui/templates/fields/listing.ts:399-410",
      ],
    },
  ],
  "donation-page": [
    {
      fact: "A donation listing lets the donor pay more than the starting price.",
      sources: [
        "../tickets/specs/catalogue/each-listing-type-has-a-guide.feature:53-57",
        "../tickets/src/ui/templates/admin/listings/form-sections.tsx:59-62",
      ],
    },
  ],
  "hireable-item-form": [
    {
      fact: "The hireable item starts with a one-day booking duration. The form includes a choice of lengths.",
      sources: [
        "../tickets/specs/catalogue/each-listing-type-has-a-guide.feature:41-45",
        "../tickets/src/ui/templates/admin/listings/form-sections.tsx:46-56",
        "../tickets/src/ui/templates/admin/listings/form-sections.tsx:62-67",
        "../tickets/src/ui/templates/admin/listings/form-sections.tsx:227-236",
      ],
    },
  ],
  "hireable-item-page": [
    {
      fact: "A hire listing gives the tent its own page. The form collects a phone number and address alongside the date and quantity.",
      sources: [
        "../tickets/specs/catalogue/each-listing-type-has-a-guide.feature:41-45",
      ],
    },
  ],
  "listing-form": [
    {
      fact: "Add a concert to a festival group. A customer can book from the group page and the booking appears on the concert list.",
      sources: [
        "../tickets/specs/bookings/book-through-the-site.feature:16-22",
      ],
    },
  ],
  "one-off-event-form": [
    {
      fact: "For a concert on one date, choose a one-off event. The form has space for a description and a location alongside the date and time.",
      sources: [
        "../tickets/specs/catalogue/each-listing-type-has-a-guide.feature:17-27",
      ],
    },
  ],
  "one-off-event-page": [
    {
      fact: "An editor sets the date and time for a one-off event. The concert page shows both before the buyer chooses how many tickets to book.",
      sources: [
        "../tickets/specs/catalogue/each-listing-type-has-a-guide.feature:17-21",
      ],
    },
  ],
  "online-digital-form": [
    {
      fact: "The digital product form selects email. The physical product form also selects address.",
      sources: [
        "../tickets/specs/catalogue/each-listing-type-has-a-guide.feature:35-39",
        "../tickets/src/ui/templates/admin/listings/form-sections.tsx:74-75",
      ],
    },
  ],
  "online-digital-page": [
    {
      fact: "A digital product can have its own order page. In this example the form asks for a name and email, with no phone number or address.",
      sources: [
        "../tickets/specs/catalogue/each-listing-type-has-a-guide.feature:35-39",
      ],
    },
  ],
  "physical-product-form": [
    {
      fact: "The physical product form selects email and address as contact fields.",
      sources: [
        "../tickets/specs/access/what-an-editor-can-do.feature:34-39",
        "../tickets/src/ui/templates/admin/listings/form-sections.tsx:74-75",
      ],
    },
  ],
  "physical-product-page": [
    {
      fact: "An editor can save a physical product listing. Its form asks for an email and address.",
      sources: [
        "../tickets/specs/access/what-an-editor-can-do.feature:34-39",
        "../tickets/src/ui/templates/admin/listings/form-sections.tsx:74-75",
      ],
    },
  ],
  "public-booking-page": [
    {
      fact: "For a group booking, you can set a minimum as well as a maximum. This example offers zero or any number from three to ten.",
      sources: [
        "../tickets/specs/catalogue/a-listing-can-require-a-minimum-quantity.feature:41-45",
      ],
    },
  ],
  "subscription-form": [
    {
      fact: "A subscription form has an initial price, a recurring price and a payment interval. The initial interval is monthly.",
      sources: [
        "../tickets/specs/catalogue/each-listing-type-has-a-guide.feature:47-51",
        "../tickets/src/ui/templates/admin/listings/form-sections.tsx:76-82",
        "../tickets/src/ui/templates/fields/listing.ts:367-398",
      ],
    },
  ],
  "subscription-page": [
    {
      fact: "A club can sell a membership as a subscription. Its sign-up page shows the cost and asks for a name and email.",
      sources: [
        "../tickets/specs/catalogue/each-listing-type-has-a-guide.feature:47-51",
      ],
    },
  ],
  "weekly-event-form": [
    {
      fact: "A weekly event starts with one bookable weekday, one day of notice and a 90-day booking window.",
      sources: [
        "../tickets/specs/catalogue/each-listing-type-has-a-guide.feature:23-27",
        "../tickets/src/ui/templates/admin/listings/form-sections.tsx:46-56",
        "../tickets/src/ui/templates/admin/listings/form-sections.tsx:83-85",
      ],
    },
  ],
  "weekly-event-page": [
    {
      fact: "Set up a workshop as a weekly event. Each person chooses a date and a number of places on the same booking page.",
      sources: [
        "../tickets/specs/catalogue/each-listing-type-has-a-guide.feature:23-27",
      ],
    },
  ],
  "refunded-booking": [
    {
      fact: "A refund posts reversing ledger legs for the sale, any booking fee and any modifier, plus the cash handed back, so the listing stops counting the sale.",
      sources: [
        "../tickets/src/shared/accounting/kinds.ts:21-31",
        "../tickets/specs/payments/refunding-a-booking.feature:10-22",
      ],
    },
    {
      fact: "A booking can only be refunded once: a second attempt is refused before the payment provider is asked again.",
      sources: [
        "../tickets/specs/payments/refunding-a-booking.feature:24-35",
      ],
    },
  ],
  "registration-deadline": [
    {
      fact: "A listing sets a closes-at date and time, and after that moment the public booking page shows a registration-closed message instead of the form.",
      sources: [
        "../tickets/src/ui/templates/fields/listing.ts:237-244",
        "../tickets/src/ui/templates/public/reservations/ticket-page.tsx:200-212",
      ],
    },
    {
      fact: "A booking submitted after the close time is rejected, even if the form was loaded before the deadline.",
      sources: ["../tickets/src/features/public/ticket-submit/parse.ts:57-72"],
    },
  ],
  "schools-and-ptas": [
    {
      fact: "A booking can buy several places in one order, with free-text questions configurable to ask once per item so each pupil's details are collected separately.",
      sources: [
        "../tickets/src/shared/db/question-types.ts:28-54",
        "../tickets/src/ui/templates/public/reservations/line-questions.tsx:245-284",
        "../tickets/specs/catalogue/asking-buyers-a-question.feature:81-95",
      ],
    },
  ],
  "servicing-events": [
    {
      fact: "A service event holds listing capacity without creating a regular customer ticket or adding to ticket income.",
      sources: [
        "../tickets/src/shared/db/attendees/servicing.ts:112-183",
        "../tickets/src/shared/db/attendees/servicing.ts:264-294",
        "../tickets/src/shared/db/attendees/select.ts:223-240",
      ],
    },
  ],
  "site-customisation": [
    {
      fact: "Pages the owner writes are offered in the order they put them in, and each keeps the web address it was given.",
      sources: [
        "../tickets/specs/servicing/writing-the-pages-people-read.feature:47-58",
      ],
    },
    {
      fact: "Owners or editors can set the public site title and homepage text, while owners can set custom CSS loaded after the default stylesheet.",
      sources: [
        "../tickets/src/features/admin/site.ts:32-55",
        "../tickets/src/features/admin/site.ts:131-156",
        "../tickets/src/shared/settings/forms.ts:116-133",
        "../tickets/src/ui/templates/layout.tsx:65-72",
      ],
    },
  ],
  "sports-club-programme": [
    {
      fact: "A group holds several listings behind one page, and a maximum-attendees figure on the group caps combined bookings across its members.",
      sources: [
        "../tickets/src/ui/templates/fields/group.ts:24-31",
        "../tickets/src/features/admin/api-groups.ts:69-72",
      ],
    },
    {
      fact: "A daily listing counts capacity separately for each date it covers.",
      sources: ["../tickets/src/shared/capacity-rules.ts:45-47"],
    },
  ],
  "summer-appeal-purchase": [
    {
      fact: "What a pay-more listing earns is the amount the customer chose, not the amount asked, and every page showing the figure agrees.",
      sources: [
        "../tickets/specs/payments/paying-more-than-the-asking-price.feature:5-19",
      ],
    },
    {
      fact: "A pay-more listing accepts an attendee-entered amount between its configured minimum and maximum.",
      sources: [
        "../tickets/src/ui/templates/fields/listing.ts:201-235",
        "../tickets/src/ui/templates/public/reservations/controls.ts:73-110",
      ],
    },
    {
      fact: "Public custom questions support radio, select and free-text answers and are required when shown at checkout.",
      sources: [
        "../tickets/src/shared/db/question-types.ts:12-29",
        "../tickets/src/ui/templates/public/reservations/questions.tsx:40-58",
      ],
    },
  ],
  "summer-fair-volunteer-form": [
    {
      fact: "A public group booking page presents the group's active listings in one checkout.",
      sources: [
        "../tickets/src/features/public/groups.ts:19-60",
        "../tickets/src/features/public/groups.ts:98-110",
      ],
    },
    {
      fact: "A zero-total checkout creates the attendee record directly and saves custom-question answers without provider checkout.",
      sources: [
        "../tickets/src/features/public/ticket-submit/paths.ts:92-172",
      ],
    },
  ],
  "team-users": [
    {
      fact: "An invited person sets their own password on a single-use /join link, and the invite cannot be used twice.",
      sources: [
        "../tickets/src/features/admin/users.ts:312-343",
        "../tickets/src/features/join.ts:113-140",
        "../tickets/specs/servicing/what-an-editor-can-do.feature:14-25",
      ],
    },
    {
      fact: "Users have separate logins and one fixed role: owner, manager, editor or delivery agent.",
      sources: [
        "../tickets/src/shared/types.ts:577-647",
        "../tickets/src/ui/templates/fields/admin.ts:331-361",
        "../tickets/src/features/admin/users.ts:298-346",
      ],
    },
  ],
  "theatre-front-of-house": [
    {
      fact: "A group page has an attendees tab listing the bookings across the group's listings.",
      sources: ["../tickets/src/features/admin/group-page.ts:99-104"],
    },
    {
      fact: "A group's maximum-attendees figure caps bookings across all its member listings together.",
      sources: [
        "../tickets/src/ui/templates/fields/group.ts:24-31",
        "../tickets/src/features/admin/group-page.ts:85-98",
      ],
    },
  ],
  "taproom-repeating-quiz-night": [
    {
      fact: "A holiday removes its days from every daily listing's date choices, and deleting it opens the days again.",
      sources: ["../tickets/specs/bookings/taking-a-holiday.feature:5-17"],
    },
    {
      fact: "The admin calendar's availability checker shows booked and remaining places per date for a daily listing.",
      sources: ["../tickets/src/features/admin/calendar.ts:278-355"],
    },
  ],
  "workshop-terms-checkout": [
    {
      fact: "Terms are site-wide, with a group able to replace the global terms on its booking page. Individual listings do not have a terms field.",
      sources: [
        "../tickets/src/shared/settings/forms.ts:76-95",
        "../tickets/src/ui/templates/fields/group.ts:67-96",
        "../tickets/src/shared/catalog-fields/fields.ts:24-133",
      ],
    },
    {
      fact: "When terms are present, checkout requires agreement before completing a free or paid booking.",
      sources: [
        "../tickets/src/ui/templates/public/reservations/controls.ts:113-122",
        "../tickets/src/features/public/ticket-submit/parse.ts:47-55",
        "../tickets/src/features/public/ticket-submit/prepare.ts:58-81",
      ],
    },
  ],
};
