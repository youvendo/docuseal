# youvendo build of DocuSeal

This repository is youvendo's public build of [DocuSeal](https://github.com/docusealco/docuseal).
We use it for influencer contracts ("contract by link") at `legal.youvendo.de`.
What we change: the youvendo logo and the colours of [www.youvendo.de](https://www.youvendo.de),
the program name "youvendo Legal", and we remove DocuSeal's Pro offers and the help and support links
that lead to DocuSeal. Everything else is DocuSeal as released.

**Kurz auf Deutsch:** Das ist DocuSeal unter dem Namen „youvendo Legal“, mit youvendo-Logo und youvendo-Farben,
ohne Upgrade- und Pro-Angebote und ohne Hilfe-Links zu DocuSeal, sonst unverändert.
Die Zeile „Powered by DocuSeal“ bleibt (Lizenz), darunter steht ein Link „Quellcode“ auf dieses Repo.
Neue DocuSeal-Versionen übernimmt man wie unten unter „Taking over a new DocuSeal version“ beschrieben.

## Versions

| Tag here | Based on | Image (private) |
| --- | --- | --- |
| `3.4.1-yv1` | DocuSeal `3.4.1` | `ghcr.io/youvendo/performance-hub-docuseal:3.4.1-yv1` |
| `3.4.1-yv2` | DocuSeal `3.4.1` | `ghcr.io/youvendo/performance-hub-docuseal:3.4.1-yv2` |

`-yvN` counts our builds on top of one DocuSeal version. Tags are fixed: a changed build gets the next number.

The source is public here. The image is built and kept private by youvendo's Performance Hub
(workflow `DocuSeal-Image` there), from the tag of the same name in this repository; our server
pulls it when the hub is deployed. Up to tag `3.4.1-yv1` this repository also had its own build
workflow (`.github/workflows/youvendo-image.yml`); it was removed on 5 Dec 2026.

## What is changed

Every changed place carries a comment that starts with `youvendo:`. To list them all:

```sh
git grep -n "youvendo:"
git diff --stat 3.4.1 youvendo
```

### Look (since `3.4.1-yv1`)

| File | Change |
| --- | --- |
| `tailwind.config.js` | Theme colours: paper `#f4f4f0` (background), ink `#0c0d0d` (text, main buttons), lime `#d0d42f` (primary and accent), `#e7e7df` / `#dcdcd2` (shades). Taken from the CSS of www.youvendo.de. The theme keeps its name `docuseal`, so no layout file changes. |
| `app/views/submit_form/_docuseal_logo.html.erb` | The youvendo logo at the top of the signing page instead of the DocuSeal mark and name. |
| `app/views/shared/_logo.html.erb` | The youvendo sign instead of the DocuSeal mark wherever DocuSeal shows its mark (admin header, upload screen, start form). |
| `app/views/shared/_attribution.html.erb` | A small "Quellcode" / "Source code" link to this repository under the attribution line (AGPL-3.0 section 13). The attribution line itself is unchanged. |
| `YOUVENDO.md` | This file. |

### Name, logo and no Pro offers (since `3.4.1-yv2`)

Asked for by youvendo on 7 Dec 2026: the interface still said "DocuSeal", showed an "Upgrade" banner,
"Unlock with DocuSeal Pro" boxes and DocuSeal's support channels.

| Area | Files | Change |
| --- | --- | --- |
| Program name | `lib/docuseal.rb` | New `Docuseal.app_name` (constant `APP_NAME`, default "youvendo Legal"; the environment variable `APP_NAME` overrides it without a new build) and `SOURCE_URL` (this repository). `PRODUCT_NAME` stays "DocuSeal", because the attribution uses it. |
| Name in the interface | `shared/_title`, `shared/_meta`, `layouts/_head_tags`, `shared/_html_title`, `start_form/_docuseal_logo`, `templates_dashboard/index` (welcome box), `templates_share_link_qr/_logo`, `invitations/edit`, `mcp_settings/index`, `pwa/manifest.json` | "DocuSeal" → `Docuseal.app_name` in page titles, the header, the start form, the welcome box, the install name. |
| Name in e-mails to the team and in authenticator apps | `app/mailers/user_mailer.rb`, `user_mailer/invitation_email`, `devise/mailer/reset_password_instructions`, `app/controllers/mfa_setup_controller.rb` | Invitation, password reset and 2FA issuer use `Docuseal.app_name`. |
| Logo | `devise/sessions/new` (youvendo logo above the sign-in form), `app/javascript/template_builder/logo.vue` (youvendo sign in the template editor), `public/favicon*`, `public/apple-*icon*.png` (youvendo sign from the Performance Hub instead of the DocuSeal seal) | |
| Start page | `app/controllers/dashboard_controller.rb` | Signed-out visitors of `/` go to the sign-in page instead of the DocuSeal landing page. |
| Pro offers | `shared/_navbar_buttons` ("Upgrade"), `shared/_settings_nav` ("Plans Pro", "Console", and the SMS and SSO entries, which only show a Pro offer), the "Unlock with DocuSeal Pro" partials (`templates_code_modal/_placeholder`, `notifications_settings/_reminder_placeholder`, `sso_settings/_placeholder`, `sms_settings/_placeholder`, `personalization_settings/_logo_placeholder`, `submissions/_bulk_send_placeholder`), `submissions/_send_sms_button`, `esign_settings/_default_signature_row` ("DocuSeal Trusted Signature"), `users/_role_select` (Pro roles Editor and Viewer), `templates/_embedding` ("Learn more" to the DocuSeal console), template editor (`fields.vue`: locked field types; `field_settings.vue`, `field_context_menu.vue`: condition and formula only when available; `formula_modal.vue`, `conditions_modal.vue`: "Available in Pro" link; `payment_settings.vue`: link to the DocuSeal blog), `app/javascript/elements/emails_textarea.js` ("Upgrade to bulk send") | Removed. The pages `/settings/sms` and `/settings/sso` still exist and show only their title. |
| Help and support at DocuSeal | `shared/_settings_nav` (GitHub, Discord, AI chat, support e-mail; the version badge now links to this repository), `shared/_navbar` (GitHub star badge, "Console", "Ask AI", banner for the DocuSeal mobile app), `api_settings/index` (button to the DocuSeal API docs) | Removed. |

All images are embedded as `data:` URIs or are the existing favicon files, so the signing pages load nothing new
from the server (the reverse proxy in front of `legal.youvendo.de` only lets the signing routes through).
Source of the images: `https://www.youvendo.de/images/LOGO-White-1.png`, the youvendo sign and the favicons
of the Performance Hub (`app/public/` there).

### Not changed on purpose

- The attribution, required by `LICENSE_ADDITIONAL_TERMS`: `shared/_powered_by` (shown through `shared/_attribution`),
  the attribution on the completion screen of the signing form (`submission_form/completed.vue`), the e-mail attribution
  (`shared/_email_attribution`) and the link on the QR share page (`templates_share_link_qr/_branding`).
- "DocuSeal" as creator in the metadata of signed PDFs and audit trails, and the name of the signing certificate
  DocuSeal creates on first start.
- Technical names: theme `docuseal`, the `<docuseal-form>` element and `@docuseal/*` packages in the embedding code,
  the MCP configuration key, the `twitter:` meta tags, cookies and browser storage keys.
- Links that only show in DocuSeal's demo or multi-tenant mode, the e-signature disclosure link (off by default),
  `public/logo.svg` and `public/preview.png` (not shown in the interface) and the e-mail templates for signers.

## Licence

DocuSeal is licensed under AGPL-3.0 with additional terms (`LICENSE`, `LICENSE_ADDITIONAL_TERMS`).
The additional terms require that the original DocuSeal attribution stays in interactive user interfaces,
so `shared/_powered_by.html.erb` is not touched and `Docuseal.product_name`, which it shows, stays "DocuSeal". AGPL-3.0 section 13 requires that users of the network
service can get the modified source: that is this repository, linked from every page that shows the attribution.
Our changes are under the same licence.

## Repository settings

- The upstream workflow "Build Docker Images" (`.github/workflows/docker.yml`) is disabled in this fork,
  because it pushes to Docker Hub and also matches our `-yvN` tags. "CI" (lint and tests) stays on.
- No package is published from this repository (see "Versions").

## Taking over a new DocuSeal version

Example for DocuSeal `3.5.0`. Run in a clone of this repository.

1. Get the new release:

   ```sh
   git remote add upstream https://github.com/docusealco/docuseal.git   # once
   git fetch upstream --tags
   git switch youvendo
   git merge --no-ff 3.5.0 -m "Merge DocuSeal 3.5.0"
   ```

2. Conflicts can only come from the files in the tables above. Keep upstream's version of everything
   and put our small change back on top (each place has a `youvendo:` comment). If upstream renamed or moved
   one of the files, find the new place (`grep -rn "shared/logo\|docuseal_logo\|shared/attribution" app/views`)
   and move the change there. Then look for new Pro offers and DocuSeal links that came with the release:

   ```sh
   git diff 3.5.0 youvendo --stat
   grep -rn "unlock_with_docuseal_pro\|CONSOLE_URL\|CLOUD_URL\|docuseal.com/pricing\|t('upgrade')" app/views app/javascript
   ```

   Hits in places that only run in multi-tenant or demo mode can stay.

3. Check that only our files differ from the release and that the attribution is untouched:

   ```sh
   git diff --stat 3.5.0 youvendo
   git diff 3.5.0 youvendo -- app/views/shared/_powered_by.html.erb   # must be empty
   ```

4. Test locally (Docker, throwaway database, nothing on the live server):

   ```sh
   echo 3.5.0-yv1 > .version
   docker build --platform linux/amd64 -t docuseal-yv:test .
   docker run --rm -p 3001:3000 docuseal-yv:test
   ```

   Open http://localhost:3001, create a user, upload a PDF as a template, create a signing link and open it
   in a phone-sized window. The youvendo logo is at the top, "Powered by DocuSeal" and "Quellcode" are
   under the document. Signed in, the header says "youvendo Legal", and there is no "Upgrade", "Pro",
   "Console" or DocuSeal support link in the menu and the settings. Afterwards `git checkout -- .version` (the file is committed empty; only the image build fills it).

5. Push the branch and the tag:

   ```sh
   git push origin youvendo
   git tag -a 3.5.0-yv1 -m "DocuSeal 3.5.0 with youvendo look"
   git push origin 3.5.0-yv1
   ```

6. In the Performance Hub, open a pull request that changes the DocuSeal image in `compose.yml` to
   `ghcr.io/youvendo/performance-hub-docuseal:3.5.0-yv1` (without digest). The push starts the workflow
   `DocuSeal-Image` there, which builds the image from the tag and ends with the line for `compose.yml`
   including the digest (DEVELOPER-GUIDE 3.14, step 10). Add a row to the table under "Versions" above.
