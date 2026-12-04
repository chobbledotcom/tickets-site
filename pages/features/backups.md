---
title: Backups & Restore - Chobble Tickets
meta_title: Ticketing Database Backups & Restore | Chobble Tickets
meta_description: Download your whole database as a single zip, restore it with one command, and know that updates refuse to run without a backup from the last hour.
permalink: /features/backups/
ticket_evidence_capture: backup-restore
eleventyNavigation:
  key: Backups & Restore
  parent: Platform & Integrations
  order: 8
blocks:
  - type: hero
    class: gradient
    content: |-
      # Backups and restore

      Download your whole database as a single zip file, restore it with one command, and know that updates refuse to deploy unless a backup was taken in the last hour.
  - type: markdown
    content: |
      ## One zip, everything included

      A backup exports every database table into a single zip file, with
      one SQL file per table and a manifest listing each table's row
      count. The site owner can download it from the admin panel and keep
      it anywhere.

      Attendee personal data stays [encrypted](/features/encrypted/)
      inside the backup, exactly as it is stored in the database. A copy
      of the backup file on its own does not reveal attendee details.

      ## A complete local snapshot

      A site can also take a complete local snapshot of its database. For a
      self-hoster, this means a copy of everything without working through a
      cloud console.

      ## Restore with one command

      A restore runs from the command line, not from the admin panel, because
      a large restore is too big for one page request. The backups page shows
      the command. It prints what the backup contains, warns if the backup was
      made under a different database schema, and asks for a typed
      confirmation before anything is changed.

      Each site records which version of the code it is running. A backup
      carries that version with it, so after a restore Chobble Tickets
      shows the recorded version and the matching code can be redeployed,
      returning data and code to the same point. A restore also refuses
      to load a backup made by a newer version than the one running.

      ## Updates require a fresh backup

      The update button refuses to deploy a new version unless a backup
      of that site's database was taken within the last hour. This means
      there is always a recent restore point from before any update.

      ## The site during an update

      While an update runs, the site switches to a "being updated" mode.
      Pages still load, but bookings, check-ins and admin changes are
      refused with a message asking people to try again shortly, so the
      database stays still while it is upgraded. Payment provider
      notifications that arrive during the update get a "try again later"
      answer, so the provider can send them again once the update is done.

      If the site does not switch into that mode within about a minute, the
      update stops before anything changes and the site takes bookings
      again. If the new version does not answer correctly after it is
      published, the site stays in update mode rather than taking bookings
      on a version that may be broken.
  - type: split-image
    content: |
      ## Restored bookings

      Restoring a saved backup brings its listings and bookings back. This
      attendee list shows Jane Doe and her email on the restored Summer Concert.
    figure_src: /images/screenshots/backup-restore.png
    figure_alt: A screenshot of the restored Summer Concert attendee tab, showing Jane Doe and jane@example.com
    figure_caption: 'Restoring the saved backup brings back the Summer Concert listing with Jane Doe and her email on its attendee tab. <small><a href="https://github.com/chobbledotcom/tickets/blob/main/specs/records/backup-and-restore.feature">(src)</a></small>'
  - type: cta
    button:
      text: Get Started
      href: https://tix.chobble.com/listings
      variant: secondary
      size: lg
    content: |-
      ## Your data, downloadable

      Sign up for managed hosting at £50/year or £5/month. Your database is yours to download at any time.
name: "Backups & Restore"
---
