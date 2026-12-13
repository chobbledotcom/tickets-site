---
title: Your Event Listings Website - Chobble Tickets
meta_title: Your Event Listings Website - Chobble Tickets
meta_description: Publish a public website with your event listings, nested categories, image cards, news, content pages, customer reviews and an optional contact page.
permalink: /features/your-public-website/
ticket_evidence_capture: page-anybody-can-read
eleventyNavigation:
  key: Your Public Website
  parent: Customising Your Site
  order: 7
blocks:
  - type: hero
    content: |-
      # Your public website

      A Chobble Tickets site can provide a homepage, event listings, nested categories, news, content pages, customer reviews and an optional contact page. If you already have a website, you can switch the public site off and share booking links directly.
  - type: split-image
    content: |
      ## Pages you write, alongside the listings

      Write a page, give it a name and choose the web address it lives at.
      There is no separate step to publish it: it is at that address from the
      moment you save it, and the site's navigation offers it beside Home and
      Listings.
    figure_src: /images/screenshots/oakfield-public-website.png
    figure_alt: A screenshot of a public site page called Directions, reached from the site's own navigation alongside Home and Listings
    figure_caption: 'A page is live at the address its owner chose as soon as it is written, for a visitor who never signs in. <small><a href="https://github.com/chobbledotcom/tickets/blob/main/specs/pages/writing-the-pages-people-read.feature">(src)</a></small>'
  - type: markdown
    content: |
      ## What a page holds

      A page's content is written in Markdown, and it carries an ordered
      list of items: sub-pages, listings, and groups.

      These items form a navigable menu, so a page about workshops can
      link straight to the workshop listings and to further sub-pages.
      You choose the order the pages are offered in, and you can take one
      down by typing its name to confirm.

      When a visitor opens a booking from a page's own list, the menu marks
      that page and the item they are booking, and offers the page's other
      items beside it. A booking of several things at once marks nothing,
      because it belongs to no single entry.

      ## Appearance

      You set the site title, which appears as the main heading on every
      public page, and can upload a header image. The homepage text and
      contact page text are written in Markdown.

      The site serves its own robots.txt, which tells search engines which
      parts of the site they may index. While the public site is switched on,
      it also serves a sitemap at `/sitemap.xml`. The
      sitemap lists the homepage, every content page and news post, and
      every listing and group that is not hidden, so search engines can find
      new events without waiting to follow a link. Both use your custom
      domain once it has passed validation.

      The site renders in a [light or dark theme](/features/light-and-dark-themes/),
      and a toggle controls whether links are underlined. For anything
      beyond that, you can write your own CSS, which is served to
      visitors at /custom.css. The site can also run on your own
      [custom domain](/features/custom-domain/).

      Every public page link offers Share, QR code and Embed actions, so
      each page can be passed on, printed as a code, or placed inside
      another website with the [embeddable widget](/features/embeddable-widget/).

      ## Categories and image listing mode

      Turning on the optional Categories feature in settings lets you group
      listings and groups into nested, ordered category pages. Under Site
      Listings settings, you choose how categories appear in the public menu:
      the Listings link alone, the Listings link with a category sub-menu,
      top-level categories replacing the Listings page, or hidden from the
      menu while still reachable by direct link.

      On the same screen, Listing mode switches your catalogue between text
      descriptions and image cards. In image mode, each listing, group or
      package card displays the first picture from its Images tab, falling
      back to the site header image when none is attached.

      ## Customer reviews

      Customer reviews are switched off until you enable them under Site
      Reviews. Once enabled, the site publishes a Reviews page and shows
      linked reviews on listings, categories, news posts and content pages.

      Organisers add and edit reviews in the admin panel or through the
      [admin API](/features/admin-api/). The open source repository also
      includes command-line import scripts for bringing in existing reviews
      from Google, Facebook and Etsy.

      ## Contact form

      The contact page appears when it has contact content or an enabled form,
      and the form can be switched on or off from the admin panel. On Chobble's
      managed hosting, [Botpoison](https://botpoison.com) spam protection is
      included and already configured, making each sender's browser solve a
      small computational puzzle before the form submits.

      A self-hosted site runs the contact form without spam checks until its
      operator adds `BOTPOISON_PUBLIC_KEY` and `BOTPOISON_SECRET_KEY` in the
      environment secrets.

      ## Or switch it all off

      If you only want Chobble Tickets for bookings, you can turn the
      public site off. Public pages then redirect away, but direct ticket
      links keep working, so you can link to bookings from your existing
      website.
  - type: cta
    button:
      text: Get Started
      href: https://tix.chobble.com/listings
      variant: secondary
      size: lg
    content: |-
      ## A website included

      Sign up for managed hosting at £50/year or £5/month and get a public website alongside your ticketing.
name: Your Public Website
---
