---
title: Custom Questions - Chobble Tickets
meta_title: Custom Registration Form Questions | Chobble Tickets
meta_description: Add multiple-choice or free-text questions asked per order, per listing or per item at checkout, encrypted before payment and across admin views and CSV exports.
permalink: /features/custom-questions/
eleventyNavigation:
  key: Custom Questions
  parent: Managing Events
  order: 10
blocks:
  - type: hero
    content: |-
      # Custom questions

      Booking questions ask each customer for the details a listing needs, such as a meal choice, a T-shirt print or a pupil's name. A question can offer fixed choices or a box for the customer's own words, and free-text questions can ask once per order, once per listing or once per item.
  - type: split-image
    content: |
      ## Collect what you need to know

      Custom questions let you collect additional information beyond name and
      email at checkout. You add questions to any event, and attendees answer
      them during the booking process.

      Admins create questions with a set of answer options (for
      multiple-choice) or a text field (for free-text answers), then assign
      them to one or more events. Order-level questions are deduplicated across
      a multi-event group booking so buyers answer them once, while free-text
      questions can instead ask once per listing or once per item.

      All questions are required, keeping your data complete and consistent.
    figure_src: /images/screenshots/custom-questions-checkout.png
    figure_alt: Saturday Bread Workshop checkout filled in with bread-making experience and food allergy answers
    figure_caption: Collect structured choices and free-text details during booking.
  - type: split-image
    reverse: true
    content: |
      ## One per order, one per listing, or one per item

      When you add a free-text question in admin, you choose how often it asks:

      - **One per order** - asked once for the whole checkout (the default),
        even when the buyer books several listings or multiple tickets.
      - **One per listing** - asked once under each assigned listing in a
        multi-listing order, so a parent booking two different workshops can
        name which child attends each one.
      - **One per item** - asked once for every ticket or item booked on a
        listing, so one order can collect the name of each pupil on a school
        trip or the name to print on each custom T-shirt.

      Multiple-choice questions always ask once per order, because a chosen
      option can change the order price. You cannot change how often a question
      asks after creating it; add a new question if you need a different level.

      Question text also accepts Markdown formatting for bold text, links,
      lists or multi-paragraph instructions.
    figure_src: /images/screenshots/custom-questions-admin-setup.png
    figure_alt: Admin Add question form with Question text set to Name to print on T-shirt, Display as set to Free text, and Ask set to One per item
    figure_caption: In the admin area, choose whether a free-text question asks once per order, once per listing or once per item.
  - type: split-image
    content: |
      ## Per-item questions during checkout

      When a question is set to **One per item**, the checkout form adds one
      answer box for each ticket or item as the buyer raises the quantity. In
      this example, one parent books two places on the Science Museum Trip and
      two Custom Trip T-Shirts in a single £44 order, entering each pupil's
      name and each T-shirt print before paying.

      Organisers do not need to ask buyers to place separate orders for each
      person, or chase missing names and printing details by email afterwards.
      Each answer stays linked to its listing and item number all the way
      through checkout and into the admin record.
    figure_src: /images/screenshots/custom-questions-per-item.png
    figure_alt: Year 5 Science Trip checkout for Nadia Patel ordering two Science Museum Trip places and two Custom Trip T-Shirts, with separate Pupil name boxes for Maya Patel and Leo Patel and separate Name to print on T-shirt boxes for MAYA and LEO
    figure_caption: Raising the quantity on a listing adds a separate answer box for each item at checkout.
  - type: markdown
    content: |
      ## Two answer types

      Questions support two answer types:

      - **Multiple-choice** - attendees pick from a set of options you define.
        Useful for meal preferences, T-shirt sizes, transport options or
        accessibility requirements.
      - **Free text** - attendees type an answer into a text field. Useful
        for pupil names, custom printing text, dietary details or emergency
        contacts.

      A question cannot be switched between types once it has answers, so
      the data stays consistent. If you want to stop offering a
      multiple-choice option, you can deactivate it instead of deleting it,
      which keeps historic answers valid.

      ## Answers that affect the price

      You can link a multiple-choice answer to a
      [price modifier](/features/promo-codes-and-add-ons/). When an attendee
      picks that answer, the modifier applies automatically. This lets you
      offer pricing tiers, meal add-ons, parking or concessions directly from
      the question, without separately configuring a promo code or add-on.

      The answer-triggered modifier uses the same pricing engine as promo
      codes and add-ons, so stock limits, scoping and the live running total
      all work the same way. An answer-triggered modifier can also be capped
      per order, so a charge such as a delivery-area fee does not multiply
      across every ticket in one order.
  - type: split-image
    reverse: true
    content: |
      ## Reading and editing answers in admin

      Custom question answers are not buried in a separate report. They appear
      across the admin area: on the customer booking page (grouped by listing
      and item), in event and group views, as columns in the attendees table,
      in [CSV exports](/features/csv-export/), and inside
      [confirmation emails](/features/email-templates/) when your template
      includes them.

      If an organiser later edits a per-listing or per-item answer, or removes
      a listing from the booking, Chobble Tickets keeps a record of what the
      buyer originally wrote at checkout. Lowering a booking's quantity keeps
      answers for the removed items behind a red warning on the customer page
      and customer lists until you raise the quantity again or explicitly
      delete them.
    figure_src: /images/screenshots/custom-questions-admin-answers.png
    figure_alt: Admin booking record for Nadia Patel showing two Science Museum Trip places, two Custom Trip T-Shirts, and the Answers for each listing section with Maya Patel, Leo Patel, MAYA and LEO
    figure_caption: In admin, each per-item answer appears against its listing and item number on the customer record.
  - type: markdown
    content: |
      ## Encrypted before payment and never leaked to payment providers

      Free-text answers are never stored unencrypted at Chobble, either while a
      buyer is paying or after the booking is saved. Before the buyer leaves
      for Stripe, Square or SumUp, Chobble Tickets seals the pending order and
      all custom question answers in its own database using a fresh random
      encryption key.

      Chobble Tickets wraps that key with a random token (or checkout reference
      for SumUp), hands only that token to the payment provider, and keeps no
      copy of the token in the database. Payment providers never receive pupil
      names, allergy notes, custom T-shirt prints or other answers, so those
      details do not leak to Stripe, Square or SumUp and cannot hit provider
      metadata size limits on large group orders.

      Because the database does not hold the token, a database backup cannot
      open a pending checkout. When payment confirms, the payment provider
      returns the token, Chobble Tickets re-encrypts the personal details and
      free-text answers under the organiser's public key, and it strips the
      personal details from the sealed checkout record straight away. Saved
      answers are readable only inside a signed-in keyed admin session (see
      [how encryption works](/features/encrypted/) and
      [who can see your data](/features/who-can-see-your-data/)).
  - type: markdown
    content: |
      ## Example

      A school runs a Year 5 Science Trip alongside a Custom Trip T-Shirt
      listing in one group. A per-item "Pupil name" question sits on the trip,
      and a per-item "Name to print on T-shirt" question sits on the shirt.
      Parents with two children book everything in one payment, the school
      exports one CSV list for the trip register and shirt printer, and none of
      the pupils' names are sent to the payment provider.

      ## Limits

      Every question on a listing must be answered, so there are no optional
      questions. Multiple-choice questions ask once per order rather than per
      ticket, and a question's answer level cannot be changed once created.

      Answers are not included in [webhook](/features/webhooks/) messages, so
      another system that needs them reads the attendee list through the
      [admin API](/features/admin-api/) or a CSV download. Deleting a question
      asks for its exact text, so it is not deleted by mistake, and these rules
      are published as [booking question test
      cases](https://github.com/chobbledotcom/tickets/blob/main/specs/catalogue/asking-buyers-a-question.feature).

  - type: cta
    button:
      text: Get Started
      href: https://tix.chobble.com/listings
      variant: secondary
      size: lg
    content: |-
      ## Get started

      Booking questions come with every hosted site, at £50 a year or £5 a month.
name: Custom Questions
---
