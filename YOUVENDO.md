# youvendo build of DocuSeal

This repository is youvendo's public build of [DocuSeal](https://github.com/docusealco/docuseal).
We use it for influencer contracts ("contract by link") at `legal.youvendo.de`.
The only change is the look: the youvendo logo and the colours of [www.youvendo.de](https://www.youvendo.de).
Everything else is DocuSeal as released.

**Kurz auf Deutsch:** Das ist DocuSeal mit youvendo-Logo und youvendo-Farben, sonst unverändert.
Die Zeile „Powered by DocuSeal“ bleibt (Lizenz), daneben steht ein Link „Quellcode“ auf dieses Repo.
Neue DocuSeal-Versionen übernimmt man wie unten unter „Taking over a new DocuSeal version“ beschrieben.

## Versions

| Tag here | Based on | Image (private) |
| --- | --- | --- |
| `3.4.1-yv1` | DocuSeal `3.4.1` | `ghcr.io/youvendo/performance-hub-docuseal:3.4.1-yv1` |

`-yvN` counts our builds on top of one DocuSeal version. Tags are fixed: a changed build gets the next number.

The source is public here. The image is built and kept private by youvendo's Performance Hub
(workflow `DocuSeal-Image` there), from the tag of the same name in this repository; our server
pulls it when the hub is deployed. Up to tag `3.4.1-yv1` this repository also had its own build
workflow (`.github/workflows/youvendo-image.yml`); it was removed on 5 Dec 2026.

## What is changed

| File | Change |
| --- | --- |
| `tailwind.config.js` | Theme colours: paper `#f4f4f0` (background), ink `#0c0d0d` (text, main buttons), lime `#d0d42f` (primary and accent), `#e7e7df` / `#dcdcd2` (shades). Taken from the CSS of www.youvendo.de. The theme keeps its name `docuseal`, so no layout file changes. |
| `app/views/submit_form/_docuseal_logo.html.erb` | The youvendo logo at the top of the signing page instead of the DocuSeal mark and name. |
| `app/views/shared/_logo.html.erb` | The youvendo sign instead of the DocuSeal mark wherever DocuSeal shows its mark (admin header, upload screen, start form). The word "DocuSeal" next to it in the admin header stays. |
| `app/views/shared/_attribution.html.erb` | A small "Quellcode" / "Source code" link to this repository under the attribution line (AGPL-3.0 section 13). The attribution line itself is unchanged. |
| `YOUVENDO.md` | This file. |

Both logos are PNG images embedded as `data:` URIs in the templates, so the pages load nothing new
from the server (the reverse proxy in front of `legal.youvendo.de` only lets the signing routes through).
Source of the images: `https://www.youvendo.de/images/LOGO-White-1.png` and the youvendo sign of the
Performance Hub, both recoloured from white to ink `#0c0d0d`.

Not changed on purpose: the attribution "Powered by DocuSeal - open source documents software",
the page title suffix "| DocuSeal", the favicon, e-mail templates and all behaviour.

## Licence

DocuSeal is licensed under AGPL-3.0 with additional terms (`LICENSE`, `LICENSE_ADDITIONAL_TERMS`).
The additional terms require that the original DocuSeal attribution stays in interactive user interfaces,
so `shared/_powered_by.html.erb` is not touched. AGPL-3.0 section 13 requires that users of the network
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

2. Conflicts can only come from the files in the table above. Keep upstream's version of everything
   and put our small change back on top. If upstream renamed or moved one of the files, find the new place
   (`grep -rn "shared/logo\|docuseal_logo\|shared/attribution" app/views`) and move the change there.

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
   under the document. Afterwards `git checkout -- .version` (the file is committed empty; only the image build fills it).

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
