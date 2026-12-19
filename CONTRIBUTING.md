# Contributing

The list is generated. Edit `data/projects.json`, never `README.md`.

## What gets in

- Open source licence, and you can run it on your own hardware or server. Hosted-only products are out.
- Not archived, and pushed to within the last 90 days.
- At least 500 stars, or at least 100 stars and under a year old (the Rising lane).
- Working install instructions (Docker image, compose file or a documented binary).
- One project per pull request.
- New project? Add `"rising": true` to the entry. Rising projects need at least 100 stars, must be under a year old, and are listed in their own section until they reach 500 stars, when they move to their category on their own. They leave the list if they are still under 500 stars after a year.
- Your own project is welcome, but say so in the PR.

## How to add one

1. Open an issue with the "Submit a project" form, or send a PR that appends an object to `data/projects.json`:

   ```json
   { "name": "Name", "repo": "owner/name", "category": "Chat Interfaces", "description": "One sentence, max 120 characters." }
   ```

2. Use one of the existing categories.
3. Describe it in your own words. No marketing language, no emoji, no em or en dashes.

CI checks the schema, duplicates, and that the new repo exists, is not archived and meets the star floor. Stars, last push and status are filled in by the weekly job, so do not add them.

## Translations

`README.id.md` (Bahasa Indonesia) is generated from `data/i18n/id.json` by `scripts/localize.mjs`, which runs after the weekly refresh. To fix or add a translation, edit `data/i18n/id.json`: `descriptions` is keyed by `owner/name`, and `categories` is keyed by the English category name. Entries without a translation fall back to the English text, so the file can lag behind the list without breaking the weekly job.

## What gets removed

The weekly job moves a project to Unmaintained when it is archived, deleted, or has no push for more than a year. It returns on its own when it is active again.
