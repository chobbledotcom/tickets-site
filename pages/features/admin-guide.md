---
title: Built-in Admin Guide - Chobble Tickets
meta_title: Built-in Admin Guide - Chobble Tickets
meta_description: Every Chobble Tickets site has a help guide inside its admin area, with over 280 questions and answers across 55 sections plus short guide videos.
permalink: /features/admin-guide/
ticket_evidence_capture: online-digital-form
eleventyNavigation:
  key: Built-in Admin Guide
  parent: Managing Events
  order: 8
blocks:
  - type: hero
    content: |-
      # Built-in admin guide

      Every Chobble Tickets site has a help guide inside its own admin area, at `/admin/guide`. It answers over 280 questions about running the site across 55 sections, covering listings, payments, refunds, email, check-in, categories and warehouse stock.
  - type: split-image
    content: |
      ## Questions and answers in one place

      Each answer sits under a question you can open and close, such as "What
      happens when someone books a paid ticket?" or "How do I refund one
      attendee?". The whole guide is one page, so it can be read from top to
      bottom or opened at a single answer.
    figure_src: /images/screenshots/admin-guide-listings.png
    figure_alt: Mobile admin guide with an answer about standard and daily listings expanded
    figure_caption: Open an answer while you work, without leaving your ticket site.
  - type: markdown
    content: |
      ## What the guide covers

      The guide has 55 sections. They run from getting started and setting up
      listings, categories and warehouse stock, through payments, tax, refunds
      and ticket check-in, to email templates, custom domains, redirects,
      backups, webhooks and the APIs. The payments section explains how to
      find a Stripe secret key or a Square location ID, step by step.

      Some answers change to match your site. If the host has set up email
      sending for you, the email section names the provider and the address
      your confirmations come from.

      ## Short guide videos on admin forms

      When a site carries recorded guide videos, a video button appears beside
      the page title on the Create a listing and Add new customer forms.
      Selecting it plays a short walkthrough in a window on the page, matched
      to the listing type you picked, so staff can check a form without
      leaving it.
  - type: split-image
    content: |
      ## An example from the digital product form

      The contact options depend on the type of listing. The ebook form has email ticked. A [physical product](/perfect-for/performers-and-artists/) starts with an address ticked too.
    figure_src: /images/screenshots/online-digital-form.png
    figure_alt: Digital product settings with Email ticked and Phone number, Address and Special instructions unticked
    figure_caption: 'For this ebook, the only contact option selected is email. <small><a href="https://github.com/chobbledotcom/tickets/blob/main/specs/catalogue/each-listing-type-has-a-guide.feature">(src)</a></small>'
  - type: markdown
    content: |
      ## Links from the page you are on

      Admin pages that have a matching guide section show a guide link at the
      bottom. The link opens the guide at that section, so help on refunds
      opens at the refunds answers.

      ## Who can read it

      The full guide is for owners and managers. [Editors](/features/editors/),
      who write listings and site content but cannot see bookings, get a help page
      that covers text formatting only.

      ## Where the answers come from

      The guide is part of the Chobble Tickets source code, which is
      [published in full](/features/open-source/). It ships in the same
      software updates as the features it describes.
  - type: cta
    button:
      text: Get Started
      href: https://tix.chobble.com/listings
      variant: secondary
      size: lg
    content: |-
      ## Get started

      Managed hosting costs £50 a year or £5 a month, with the guide and every other feature included.
name: Built-in Admin Guide
---
