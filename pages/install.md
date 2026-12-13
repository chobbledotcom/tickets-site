---
title: Install Chobble Tickets - Self-Hosting Guide
meta_title: Install Chobble Tickets on Bunny Edge | Chobble Tickets
meta_description: Step-by-step instructions to self-host Chobble Tickets on Bunny Edge Scripting using a GitHub fork, a libSQL database, and GitHub Actions.
permalink: /install/
redirect_from:
  - /features/deployment/
eleventyNavigation:
  key: Install
  order: 6
blocks:
  - type: hero
    content: |-
      # Install Chobble Tickets

      Run the full AGPL-3.0-only ticketing platform on your own Bunny.net account using a GitHub fork and GitHub Actions, with no Chobble software fee.
    buttons:
      - text: Fork on GitHub
        href: https://github.com/chobbledotcom/tickets/fork
        variant: primary
        size: lg
      - text: View managed hosting
        href: /hosting/
        variant: secondary
        size: lg
  - type: markdown
    content: |
      ## Before you start

      Chobble Tickets compiles to a single JavaScript file that runs on Bunny
      Edge Scripting, a serverless platform that runs code on Bunny's network
      only when a request arrives. There is no virtual private server to rent,
      no reverse proxy to configure, no TLS certificate to renew and no
      operating system to patch.

      Self-hosting pays Chobble £0 because Chobble does none of the hosting or
      maintenance work. You pay your infrastructure providers directly and take
      responsibility for updates, backups and configuration. Organisers who
      prefer Chobble to handle setup and updates can use
      [managed hosting](/hosting/) for £50 a year or £5 a month.

      To follow this guide you need:

      - A [GitHub](https://github.com) account.
      - A [Bunny.net](https://bunny.net) account.
      - A terminal with `openssl` (built into macOS and Linux, and included in
        Git Bash on Windows) to generate random encryption keys.

      ## Step 1: Sign up for Bunny.net and create your resources

      ### Create a Bunny.net account

      Sign up at the [Bunny.net dashboard](https://dash.bunny.net). Bunny offers
      a 14-day free trial without a credit card, after which accounts move to
      pay-as-you-go billing with a $1/month account minimum across all services.

      ### Copy your Bunny account API key

      Chobble's GitHub Actions deploy workflows authenticate against
      `api.bunny.net` using your account API key rather than a per-script deploy
      key. The account key lets the workflow pause writes during an update,
      upload the compiled script and publish it.

      1. Open the [Bunny dashboard](https://dash.bunny.net) and click your
         account icon.
      2. Select "Edit account details" (or open "Account" in the sidebar) and
         open the "API" section.
      3. Copy your API key and keep it ready for Step 4.

      ### Create a libSQL database

      Chobble Tickets stores listings, settings and encrypted attendee records
      in a libSQL database, which is an HTTP-accessible form of SQLite.

      1. In the Bunny dashboard, go to Edge Platform > Database and create a new
         database.
      2. Open your new database and select the "Access" tab.
      3. Copy the Database URL (it starts with `libsql://` and ends with
         `.lite.bunnydb.net`). This will be your `DB_URL`.
      4. Generate a "Full Access" auth token and copy it. Do not use a read-only
         token, because the site must run schema migrations and save bookings.
         This will be your `DB_TOKEN`.

      Do not rely on Bunny's "Add Secrets to Edge Script" shortcut on that page,
      because it creates `BUNNY_DATABASE_URL` and `BUNNY_DATABASE_AUTH_TOKEN`,
      whereas Chobble Tickets reads `DB_URL` and `DB_TOKEN`.

      If you prefer a separate database provider or need specific European
      data-residency controls, you can create a database on
      [Turso](https://turso.tech) instead and use its `libsql://` URL and
      full-access token. Chobble's managed hosting keeps every site's database
      on Turso in Ireland, because Bunny Database is still in beta.

      ### Create a standalone Bunny Edge Script

      1. In the Bunny dashboard, go to Edge Platform > Scripting and click "Add
         Script".
      2. Choose "Standalone" as the script type, not Middleware. A standalone
         script serves HTTP requests directly and creates a linked Pull Zone
         with its own public HTTPS address.
      3. Enter a name for your site (for example `my-tickets`), pick the default
         starter template and create the script. You do not need to link GitHub
         inside Bunny, because the fork's GitHub Actions workflows publish
         through the Bunny API.
      4. Note the numeric Script ID. It appears in the dashboard address bar
         (`dash.bunny.net/scripts/<ID>`) and under Deployments > Settings.
      5. Note the script's default HTTPS hostname from its overview or linked
         Pull Zone (ending in `.b-cdn.net` or `.bunny.run`). You will need its
         origin, such as `https://your-script.b-cdn.net`, in Step 4.

      ## Step 2: Add the required Bunny script secrets

      Runtime configuration lives in Bunny's encrypted Environment Secrets for
      your script. Values saved there cannot be viewed again after creation.

      First, generate a 32-byte base64 encryption key in your terminal:

      ```bash
      openssl rand -base64 32
      ```

      Store a copy of this key in a password manager before continuing.
      `DB_ENCRYPTION_KEY` encrypts site settings, email keys and payment
      credentials, and restoring a database backup onto another host requires
      the exact same key.

      In the Bunny dashboard, open your script, select Env Configuration >
      Environment Secrets, and add these three required secrets:

      | Secret | Required | Value |
      |---|---|---|
      | `DB_URL` | Yes | Your database URL (`libsql://...`) from Step 1. |
      | `DB_TOKEN` | Yes | Your database Full Access auth token from Step 1. |
      | `DB_ENCRYPTION_KEY` | Yes | The 32-byte base64 key generated with `openssl rand -base64 32`. |

      Chobble Tickets checks `DB_ENCRYPTION_KEY` on startup and refuses to run
      if the key is missing or is not 32 bytes.

      ### Optional Bunny script secrets

      A working site needs only the three secrets above. Add optional runtime
      secrets under Environment Secrets when you want the features below:

      | Secret | Purpose |
      |---|---|
      | `SCHEDULED_TASK_KEY` | Enables authenticated `POST /scheduled` maintenance runs from an external monitor such as [Uptime Kuma](https://uptime.kuma.pet) on quiet sites. Must be 32 bytes in unpadded base64url (43 characters): `openssl rand -base64 32 \| tr '+/' '-_' \| tr -d '='`. |
      | `STORAGE_ZONE_NAME`, `STORAGE_ZONE_KEY` | Enables encrypted image uploads, file attachments and in-app backups on `/admin/backup`. Create a storage zone under Storage with Europe (Falkenstein) as its main region so its hostname is `storage.bunnycdn.com`, open FTP & API Access, and use the main Password (not the read-only password) as `STORAGE_ZONE_KEY`. |
      | `BUNNY_API_KEY`, `BUNNY_SCRIPT_ID` | Enables [custom domain](/features/custom-domain/) validation and HTTPS certificate setup inside admin settings. Add `BUNNY_DNS_ZONE_ID` and `BUNNY_DNS_SUBDOMAIN_SUFFIX` if you also offer Bunny DNS subdomains. |
      | `ADMIN_EMAIL_ADDRESS`, `SUPPORT_PAGE_TEXT`, `SUPPORT_FORM_NAG_DAYS` | Enables the owner support page (`/admin/support`) and an optional superuser recovery account once email delivery is configured. |
      | `HOST_EMAIL_PROVIDER`, `HOST_EMAIL_API_KEY`, `HOST_EMAIL_FROM_ADDRESS` | Sets a fallback email provider (`mailgun-eu`, `mailgun-us`, `postmark`, `resend` or `sendgrid`) used whenever email is not configured in admin settings. |
      | `NTFY_URL`, `SENTRY_URL`, `DEBUG_KEY` | Sends error alerts (domain and error code only, no personal data) to ntfy or Sentry/Bugsink, and enables JSON build info on `GET /health` when the `X-Debug-Key` header matches `DEBUG_KEY`. |
      | `BOTPOISON_PUBLIC_KEY`, `BOTPOISON_SECRET_KEY` | Adds [Botpoison](https://botpoison.com) proof-of-work spam checks to the optional public contact form (already included on Chobble's managed hosting). |
      | `APPLE_WALLET_*`, `GOOGLE_WALLET_*` | Supplies Apple Wallet (5 variables) or Google Wallet (3 variables) credentials via environment variables instead of admin settings. |
      | `I18N_REPLACEMENTS`, `CHECKOUT_WINDOW_MINUTES`, `PRUNE_PAYMENTS_RETENTION_DAYS`, `BACKUP_PAGE_SIZE`, `DEMO_MODE` | Rebrands wording (for example `ticket\|booking`), adjusts the unpaid checkout expiry window (30 to 1,440 minutes, default 60), sets payment-record retention (default 90 days), tunes backup page size (default 500) or runs in anonymised demo mode. |
      | `CAN_BUILD_SITES`, `MAIN_INSTANCE_KEY`, `DEFAULT_DB_HOST`, `TURSO_*`, `DENO_DEPLOY_*`, `UPTIME_KUMA_*`, `READ_ONLY_FROM`, `READ_ONLY_WARN_DAYS`, `RENEWAL_URL` | Used by multi-site hosting operators who provision and manage separate Chobble Tickets instances for multiple organisers. |

      Every runtime variable is documented in full in
      [`docs/env-vars.md`](https://github.com/chobbledotcom/tickets/blob/main/docs/env-vars.md),
      [`docs/scheduled-maintenance.md`](https://github.com/chobbledotcom/tickets/blob/main/docs/scheduled-maintenance.md)
      and the generated
      [CONFIG_KEYS reference](https://chobbledotcom.github.io/tickets/doc.ts/~/CONFIG_KEYS.html).

  - type: markdown
    dark: true
    content: |
      ## Step 3: Fork the GitHub repository and prepare workflows

      1. Open the [Chobble Tickets fork page](https://github.com/chobbledotcom/tickets/fork)
         on GitHub and click "Create fork" to copy the repository into your own
         account.
      2. Leave GitHub Actions disabled for now (GitHub disables Actions on new
         forks by default). Editing the workflow files before enabling Actions
         avoids triggering failed runs before your secrets are in place.
      3. Switch the workflow runner from Ubicloud to GitHub's standard Linux
         runner. Chobble's upstream repository uses `runs-on: ubicloud-standard-4`,
         which is a third-party runner that will stay queued indefinitely on a
         fork without Ubicloud configured.

      Edit these files on the `main` branch of your fork (either in GitHub's
      web editor or after cloning locally) and replace
      `runs-on: ubicloud-standard-4` with `runs-on: ubuntu-latest`:

      - `.github/workflows/restore-deploy.yml` (used for the first deploy and
        rollbacks)
      - `.github/workflows/production-deploy.yml` (used for manual production
        deploys)
      - `.github/workflows/bunny-deploy.yml` (optional, if you want pushes to
        `main` to deploy automatically)
      - `.github/workflows/backup.yml` (optional, if you run out-of-band
        database backups from GitHub Actions)

      Commit that change to `main` in your fork before moving to Step 4.

      ## Step 4: Add the minimal GitHub secrets

      Every deploy workflow in Chobble Tickets reads its secrets from a named
      GitHub deployment environment (`production` or `staging`) rather than from
      general repository secrets. Putting secrets in an environment restricted
      to the `main` branch prevents other branches from reading your Bunny
      credentials.

      ### Minimal setup for production deploys

      1. In your fork, open Settings > Environments and click "New environment".
      2. Name the environment `production`.
      3. Under "Deployment branches and tags", choose "Selected branches and
         tags" and add a rule for `main`.
      4. Under "Environment secrets", click "Add environment secret" and add
         these three secrets:

      | Name | Type | Value |
      |---|---|---|
      | `BUNNY_ACCESS_KEY` | Secret | Your Bunny account API key from Step 1. |
      | `BUNNY_SCRIPT_ID` | Secret | Your Bunny Edge Script numeric ID from Step 1. |
      | `MAIN_SITE_URL` | Secret | Your script's public `https://` origin (for example `https://your-script.b-cdn.net`), with no path or trailing slash. |

      ### Optional: automatic deploys on every push to `main`

      If you also want `.github/workflows/bunny-deploy.yml` ("Deploy to
      Staging") to build and deploy automatically whenever you push or merge to
      `main`:

      1. Create a second environment named `staging` under Settings >
         Environments, restricted to the `main` branch.
      2. Add two Environment secrets: `BUNNY_ACCESS_KEY` (your Bunny account
         API key) and `BUNNY_STAGING_SCRIPT_ID` (the target Bunny Edge Script
         numeric ID).
      3. Open the Environment variables section (not secrets) in that same
         `staging` environment and add `STAGING_SITE_URL` set to the site's
         `https://` origin (for example `https://your-script.b-cdn.net`), with
         no path or trailing slash.

      ### Reference: all other GitHub Actions secrets

      The minimal setup above deploys a single site with all static assets
      bundled inside the edge script. The remaining secrets in the repository's
      workflows are optional and belong to specific workflows:

      | Secret group | Workflow and environment | Purpose |
      |---|---|---|
      | `DB_URL`, `DB_TOKEN`, `STORAGE_ZONE_NAME`, `STORAGE_ZONE_KEY` | `backup.yml` (`production`) | Runs manual out-of-band database backups from GitHub Actions and uploads each zip file to Bunny Storage. |
      | `MAIN_INSTANCE`, `MAIN_INSTANCE_KEY`, `STORAGE_ZONE_NAME`, `STORAGE_ZONE_KEY` | `deploy-clients.yml`, and manual runs of `production-deploy.yml` or `bunny-deploy.yml` with backup enabled | Used by multi-site hosts so workflows can fetch child database credentials, take a pre-deploy backup and upgrade a fleet across `alpha`, `beta` or `release` channels. |
      | `CDN_URL`, `CDN_BUNNY_STORAGE_ZONE_NAME`, `CDN_BUNNY_STORAGE_ZONE_KEY`, `CDN_BUNNY_STORAGE_HOST`, `CDN_BUNNY_PULL_ZONE_ID` | `production-deploy.yml`, `bunny-deploy.yml`, `deploy-clients.yml`, `release.yml`, `publish-guides.yml` | Publishes shared browser assets, image-codec WASM and admin guide videos to a dedicated Bunny Storage/Pull Zone during the build. Set all five or none, because a partial set fails the build. |
      | `SENTRY_AUTH_TOKEN`, `SENTRY_CLI_URL`, `SENTRY_ORG`, `SENTRY_PROJECT` | `production-deploy.yml`, `bunny-deploy.yml` | Injects debug IDs and uploads source maps to Sentry or self-hosted Bugsink for readable stack traces. |
      | `BUNNY_STAGING_ACCOUNT_KEY`, `STAGING_STORAGE_ZONE_NAME`, `STAGING_STORAGE_ZONE_KEY`, `HOST_EMAIL_PROVIDER`, `HOST_EMAIL_API_KEY`, `HOST_EMAIL_FROM_ADDRESS`, `PREVIEW_OWNER_USERNAME`, `PREVIEW_OWNER_PASSWORD`, `STRIPE_SECRET_KEY`, `SQUARE_ACCESS_TOKEN`, `SQUARE_LOCATION_ID`, `SUMUP_API_KEY`, `SUMUP_MERCHANT_CODE`, `CDN_STAGING_URL`, `CDN_BUNNY_STAGING_*` | `preview.yml` (`preview`) | Creates throwaway Bunny Edge preview sites for open pull requests. |
      | `STRIPE_SECRET_KEY`, `SQUARE_ACCESS_TOKEN`, `SQUARE_LOCATION_ID`, `SUMUP_API_KEY`, `SUMUP_MERCHANT_CODE`, `RESEND_*`, `POSTMARK_*`, `SENDGRID_*`, `MAILGUN_US_*`, `MAILGUN_EU_*`, `NTFY_URL`, `SENTRY_URL` | `payment-sandbox-e2e.yml`, `email-sandbox-e2e.yml` (`sandbox`) | Runs end-to-end integration tests against payment and email sandboxes, with optional failure alerts to ntfy and Sentry. |

  - type: markdown
    content: |
      ## Step 5: Deploy and launch your site

      ### Enable Actions and disable unused upstream workflows

      Open the "Actions" tab in your fork and click "I understand my workflows,
      go ahead and enable them".

      Upstream workflows such as "Test", "Docs", "Model checks" and "Production
      suite" target Ubicloud runners, and "Payment sandbox e2e" runs nightly
      against sandbox secrets. Open any workflow you do not plan to run
      (including "Deploy to Staging" if you skipped the `staging` environment),
      click the three-dot menu in the top right and select "Disable workflow"
      so it does not queue or fail on future pushes and schedules.

      ### Run the first deploy

      Normal deploy runs ("Deploy to Production" and "Deploy to Staging") check
      that `<your-site-url>/health` already answers `Up :)` before uploading, so
      they can safely lock writes while database migrations run. A brand-new
      Bunny script runs Bunny's placeholder code instead of Chobble Tickets and
      will fail that check until Chobble Tickets has been published once.

      Publish the first build from GitHub using "Restore code to a commit",
      which builds the checked-out commit and uploads it directly using
      `BUNNY_ACCESS_KEY` and `BUNNY_SCRIPT_ID`:

      1. Open your fork's `main` branch on GitHub and copy the full 40-character
         commit hash of the latest commit (click the copy button next to the
         short hash above the file list).
      2. Open the "Actions" tab, select "Restore code to a commit" in the left
         sidebar, and click "Run workflow".
      3. Paste the full 40-character commit hash into the `commit` box, leave
         `script_id` blank so it uses your `BUNNY_SCRIPT_ID` secret, and click
         "Run workflow".
      4. Wait for the workflow to turn green, then open
         `https://<your-site-hostname>/health` in your browser. Confirm that it
         displays `Up :)`.

      If you have Deno installed locally, you can deploy the first build from
      your machine instead by running `deno task deploy:edge <script-id>` with
      `BUNNY_ACCESS_KEY` (or `BUNNY_API_KEY`) in `.env` at the repository root.
      For operators provisioning multiple scripts, `deploy/create-edge-script.sh`
      (which reads `BUNNY_API_KEY` from `deploy/.env`) creates a Bunny script
      directly from the latest GitHub release.

      ### Complete initial setup at `/setup/`

      Before setup is finished, opening the home page `/` shows a "not activated
      yet" page (HTTP 503). Open `https://<your-site-hostname>/setup/` directly.

      There is no separate migration command to run. On that first request to
      `/setup/`, Chobble Tickets creates and migrates every table in your
      database automatically and opens the setup form.

      1. Enter your admin username (letters, numbers, hyphens and underscores,
         starting with a letter or number).
      2. Enter an admin password of at least 8 characters and confirm it. Keep
         a safe copy of this password: attendee personal data is encrypted with
         a key derived from keyed users' passwords, so losing every keyed
         password makes attendee records permanently unreadable.
      3. Choose your country, which sets your timezone, currency and default
         phone prefix.
      4. Read and tick the Data controller agreement and click "Complete setup".
      5. Follow the link to log in at `/admin/`.

      ### Configure payments, email, domain and features

      Once signed in to `/admin/`, finish setting up your site in the browser.
      None of these settings require redeploying the script:

      - **Payment** (`/admin/settings/payment`): choose Stripe, Square or
        SumUp and enter your credentials, plus optional booking fee and tax
        settings. Stripe and SumUp handle their webhooks automatically;
        Square's webhook is added manually in the Square developer dashboard.
        Free events work with no payment provider.
      - **Emails** (`/admin/settings/emails`): choose Resend, Postmark,
        SendGrid or Mailgun (US or EU), enter your API key and edit the
        confirmation and admin email templates.
      - **Domains** (`/admin/settings/domains`): point a CNAME record at your
        Bunny script hostname. Managing validation and HTTPS from the Domains
        page requires `BUNNY_API_KEY` and `BUNNY_SCRIPT_ID` on the script;
        otherwise, add the custom hostname directly on the script's linked Pull
        Zone in the Bunny dashboard.
      - **Optional features** (`/admin/settings/features`): the public website,
        categories, attributes, booking questions, modifiers, logistics,
        warehouse, API keys, servicing, money reports, external sources,
        invoices and subscriptions start switched off. Turn on only what you
        use from the Features page in settings.

      ### Deploying updates after launch

      Because you control the fork, updates reach your site only when you sync
      your fork with `chobbledotcom/tickets` and run a deploy.

      1. Take a database backup first from `/admin/backup` (available when
         `STORAGE_ZONE_NAME` and `STORAGE_ZONE_KEY` are configured), via the
         "Database Backup" workflow, or locally with
         `deno task backup --out backup.zip` (which requires no storage zone).
      2. Open Actions > Deploy to Production > Run workflow.
      3. Untick "Back up the database before deploying" unless you have
         configured `MAIN_INSTANCE`, `MAIN_INSTANCE_KEY`, `STORAGE_ZONE_NAME`
         and `STORAGE_ZONE_KEY` for a multi-site builder.
      4. Click "Run workflow". The job sets `UPDATE_IN_PROGRESS` on the script
         so the site refuses writes during the swap, uploads the new bundle,
         waits until the new build finishes any schema migrations, lifts
         `UPDATE_IN_PROGRESS` automatically and pushes a `deploy-YYYY-MM-DD-HHMM`
         tag to your fork.

      If you configured the `staging` environment in Step 4, pushing or merging
      to `main` triggers "Deploy to Staging" automatically without requiring
      the multi-site backup secrets.

  - type: markdown
    dark: true
    content: |
      ## Other deployment options and moving a site

      ### Docker, Fly, Render, DigitalOcean and Koyeb

      Every GitHub release publishes a prebuilt container image at
      `ghcr.io/chobbledotcom/tickets:latest` that carries the pinned Deno
      runtime, static assets and server modules. It runs on any Docker host with
      a local SQLite file or a remote libSQL database:

      ```bash
      docker run -p 3000:3000 \
        -v tickets-data:/data \
        -e DB_URL="file:/data/tickets.db" \
        -e DB_ENCRYPTION_KEY="your-base64-key" \
        ghcr.io/chobbledotcom/tickets:latest
      ```

      The repository also includes `fly.toml` (with `min_machines_running` set
      to zero so idle machines stop), `render.yaml` and
      `.do/deploy.template.yaml` for Fly.io, Render, DigitalOcean App Platform
      and Koyeb. Those hosts require only `DB_URL` and `DB_ENCRYPTION_KEY` (plus
      `DB_TOKEN` for a remote database). Unlike Bunny Edge Scripting, running a
      container on your own server leaves you responsible for maintaining that
      host.

      ### Local desktop app and Nix package

      For trying Chobble Tickets locally without cloud hosting, GitHub
      Releases publish packaged desktop builds, and the repository includes
      `deno task start:desktop` and a `flake.nix` package (`nix build
      .#default`). The desktop build runs a local server on `127.0.0.1` and
      creates a per-user SQLite database, a private encryption key and local
      file storage automatically.

      ### Moving a site between hosts

      A [database backup](/features/backups/) is a single zip holding every
      table, and restoring it onto a new host requires three things alongside
      the zip file:

      - The exact same `DB_ENCRYPTION_KEY` used when the backup was created.
      - A keyed user's password (or enabled recovery credentials) to unlock
        encrypted attendee personal data.
      - The same Bunny Storage zone and its `STORAGE_ZONE_NAME` and
        `STORAGE_ZONE_KEY` credentials, because uploaded images and attachments
        live in storage rather than inside the database zip.

      If you only want to copy event setup into a fresh site without historical
      bookings, use [catalogue import and export](/features/catalogue-import-export/)
      to move listings, groups, prices, memberships and packages as versioned
      JSON.

      ### Hosting sites for several organisers

      Chobble Tickets includes a built-in site builder (`CAN_BUILD_SITES=true`)
      for technical providers who host separate instances for multiple
      organisers on Bunny Edge or Deno Deploy, with per-site databases,
      encryption keys, Uptime Kuma monitors and `alpha`, `beta` or `release`
      update channels. See the [hosting options page](/hosting/) and the
      [technical documentation](https://chobbledotcom.github.io/tickets/doc.ts/index.html)
      for details.

      ## References

      - [Chobble Tickets on GitHub](https://github.com/chobbledotcom/tickets) - source code, workflows and deployment scripts
      - [Environment variables reference](https://github.com/chobbledotcom/tickets/blob/main/docs/env-vars.md) - full list of runtime and build variables
      - [Scheduled maintenance guide](https://github.com/chobbledotcom/tickets/blob/main/docs/scheduled-maintenance.md) - `/scheduled` endpoint and Uptime Kuma setup
      - [Technical documentation](https://chobbledotcom.github.io/tickets/doc.ts/index.html) - generated module and `CONFIG_KEYS` reference
      - [Hosting options](/hosting/) - comparison of managed hosting and self-hosting
      - [Hosting with a coding agent](/features/coding-agents/) - repository rules, tests and CLI tools for agent-assisted setups
  - type: cta
    button:
      text: Start for £5
      href: https://tix.chobble.com/listings
      variant: primary
      size: lg
    content: |-
      ## Prefer Chobble to host it

      Managed hosting costs £50/year or £5/month, with every feature included
      and no per-ticket platform fee. Charities, community groups, artists and
      musicians pay half on either billing period.
name: Install
---
