---
title: Parent/Child Listings - Chobble Tickets
meta_title: Required Child Listings - Chobble Tickets
meta_description: A parent listing can require buyers to choose child listings - required extras, options, or bundled items - before they can check out.
permalink: /features/parent-child-listings/
eleventyNavigation:
  key: Parent/Child Listings
  parent: Selling Tickets
  order: 9
blocks:
  - type: hero
    content: |-
      # Parent/child listings

      A parent listing can require buyers to choose child listings before they can check out. Useful for required extras, bundled items, and any booking where one thing requires another.
  - type: split-image
    content: |
      ## When one booking needs another

      Some bookings do not stand alone. A festival pass might need a camping
      pitch. A course booking might need a materials kit. A ticket might
      require a meal add-on. Chobble Tickets lets you mark a listing as a
      parent, and require buyers to choose one or more child listings before
      they can check out.

      The parent and child are both ordinary listings, each with its own
      price, capacity, dates, questions, and description. The parent/child
      link is a relationship between them, configured from the listing edit
      page.

      ## How buyers choose

      When a buyer books a parent, the booking form shows a child selector
      underneath. They pick quantities of the child listings that, together,
      match the parent's quantity. A live "X of Q chosen" hint shows whether
      they have picked enough.

      If only one child is bookable, it auto-selects, so the buyer does not
      have to do anything. Children that do not fit the chosen date or
      duration are disabled, so a buyer cannot pick an incompatible option.

    figure_src: /images/screenshots/required-child-listings-checkout.png
    figure_alt: A festival pass checkout with two passes and one place each in general and quiet camping, totalling £120
    figure_caption: The child quantities must add up to the number of parent tickets before checkout can continue.
  - type: markdown
    content: |
      ## Children are hidden by default, or sellable alone

      By default, a child listing is not advertised on its own. It stays out
      of public listings, feeds, share links, QR codes and the JSON API entry
      points so buyers only encounter it through its parent's booking page.

      To offer an extra both as a parent add-on and as a standalone item, tick
      "Can be bought by itself" on the child's edit form. The child then keeps
      its own public listing page and card alongside its parent link. A parent
      with no bookable children left shows as sold out, because there is
      nothing to choose.

      ## Single-level only

      A child cannot also be a parent. This keeps the booking flow simple
      and avoids deeply nested choices. A daily child inherits the parent's
      date, and a multi-day child must match the parent's duration.

      ## Example

      A small festival sells a weekend pass and two camping options,
      "General camping" with 80 pitches and "Quiet camping" with 20. The
      pass is the parent and both camping options are children. A group
      buying two passes must choose two camping places before checkout, one
      of each or two of the same. When quiet camping sells out, it can no
      longer be picked and buyers can still choose general camping. When both
      sell out, the pass shows as sold out.

      ## On the attendee record

      The attendee detail page shows the relationship: a parent row lists
      the children it "includes", and a folded child row shows it is an
      "add-on under" the parent. The shared order token ties them together. If
      a parent listing is ever saved without a required child, a red warning
      appears at the top of the customer's page and customer list until staff
      assign one on the Edit tab.

      The [public JSON API](/features/public-api/) advertises a parent's
      required children on its detail and availability endpoints, and the
      booking endpoint accepts a `children` array alongside the parent
      quantity.
  - type: cta
    button:
      text: Get Started
      href: https://tix.chobble.com/listings
      variant: secondary
      size: lg
    content: |-
      ## Get started

      Parent and child listings come with every hosted site, at £50 a year or £5 a month.
name: Parent/Child Listings
---
