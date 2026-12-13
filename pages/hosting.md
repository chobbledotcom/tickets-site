---
title: Hosting Options - Chobble Tickets
meta_title: Managed and Self-Hosted Event Ticketing | Chobble Tickets
meta_description: Use Chobble managed hosting for £50 a year or £5 a month, or run the open source platform with no Chobble licence fee and separate infrastructure costs.
permalink: /hosting/
eleventyNavigation:
  key: Hosting
  order: 5
blocks:
  - type: hero
    content: |-
      # Managed and self-hosted event ticketing

      Chobble can run a separate ticketing site for £50 a year or £5 a month. Technical users can instead run the same software on infrastructure they control.
    buttons:
      - text: Start for £5
        href: https://tix.chobble.com/listings
        variant: primary
        size: lg
      - text: View source code
        href: https://github.com/chobbledotcom/tickets
        variant: secondary
        size: lg
  - type: split-image
    content: |
      ## Chobble runs the site

      Payment assigns a separate ticketing site and sends its setup link by email. Each site has its own database, encryption key, hosted address and renewal date.

      Chobble manages deployment and software updates. Organisers manage their events, team, payment account, email settings, public pages and domain from the administration area.
    button:
      text: See pricing
      href: /pricing/
      variant: secondary
    figure_src: /images/screenshots/examples-chalkiesdogs-home.png
    figure_alt: The home page of the Chalkie's School for Dogs website at chalkiesdogs.co.uk
    figure_caption: Chalkie's School for Dogs, a hosted Chobble Tickets site at its own domain.
  - type: features
    dark: true
    intro_content: |
      ## What managed hosting includes
    items:
      - icon: hugeicons:flash
        name: Site created after payment
        description: A setup link is sent by email. It sets the first owner login and password, and the country the site operates in.
      - icon: hugeicons:wallet-02
        name: <a href="/features/prepay-hosting/">Prepay, not subscription</a>
        description: Hosting is paid in advance for a month or a year. Chobble does not store card details for automatic renewal, and if a term ends the site stays in read-only mode for 24 months.
      - icon: hugeicons:database-01
        name: Separate site and database
        description: Each organiser receives a separate instance rather than an account inside a shared event marketplace.
      - icon: hugeicons:globe-02
        name: Hosted address and custom domain
        description: The site works on its supplied address and can also serve an organiser's own domain. Up to three URLs are active at once, counting the supplied subdomain and the underlying script address.
      - icon: hugeicons:refresh
        name: Software updates
        description: Chobble deploys product updates. Updates require a recent database backup before the in-app process can run.
      - icon: hugeicons:database-restore
        name: Backup and restore tools
        description: Database backups can be downloaded as zip files. Restores report the source-code version that matches the restored data.
      - icon: hugeicons:source-code
        name: No hosted-only features
        description: Managed hosting runs the <a href="/features/open-source/">same AGPL-3.0-only code</a> published on GitHub. The fee pays for hosting and maintenance.
  - type: markdown
    content: |
      ## Managed hosting or self-hosting

      | | Managed hosting | Self-hosting |
      |---|---|---|
      | Price paid to Chobble | £50/year or £5/month | £0 |
      | Initial deployment | Chobble | Organiser or technical provider |
      | Infrastructure account | Chobble | Organiser or technical provider |
      | Software updates | Chobble | Organiser or technical provider |
      | Source code | Complete AGPL-3.0-only product | Complete AGPL-3.0-only product |
      | Event and attendee administration | Organiser | Organiser |
      | Payment account | Organiser | Organiser |
      | Email provider settings | Organiser | Organiser |
      | Contact-form spam protection (Botpoison) | Included (Chobble keys) | Optional (own keys) |

      Managed hosting is intended for organisers who want to use the software without maintaining its deployment. Self-hosting is intended for people who are comfortable with databases, environment variables and deployment services.

      Self-hosting pays Chobble nothing because Chobble does none of the work. The managed price pays for running the site, updating it and supporting the organiser, so whoever takes on that work keeps the saving. The [FAQ](/faq/) covers hosting regions, read-only periods and self-hosting requirements.
  - type: markdown
    dark: true
    content: |
      ## Host one site

      A single instance can run on Bunny Edge Scripting through a fork of the
      GitHub repository, a libSQL database, a standalone edge script and GitHub
      Actions, or via Docker on any container host.

      The database sets itself up on the first request to `/setup/`. The
      organiser then creates the first owner password and chooses the site's
      country.

      Because the organiser controls the fork and deployment, no update reaches
      the site until its maintainer deploys it. The
      [install guide](/install/) gives step-by-step setup instructions for
      Bunny.net, GitHub secrets and launching the site.
  - type: markdown
    content: |
      ## Run hosting for several organisers

      Chobble Tickets also contains tools for technical providers who host sites for other organisers. A configured host can create a site, provision its database, set a new encryption key and publish it through the provider API.

      Hosted sites can use alpha, beta or release update channels. This lets a provider test a release on selected sites before deploying it more widely.

      The [technical documentation](https://chobbledotcom.github.io/tickets/doc.ts/index.html) covers site building, configuration and deployment. Providers can set their own hosting price and support terms.
  - type: cta
    button:
      text: Start for £5
      href: https://tix.chobble.com/listings
      variant: primary
      size: lg
    content: |-
      ## Use managed hosting

      The first month costs £5. Every current feature is included, with no per-ticket platform fee.
name: Hosting
---
