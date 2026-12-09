# girl, you already pay for that 💅

A small web app that gathers up every hidden perk, credit, and protection inside the stuff you already pay for: credit cards, memberships, subscriptions, phone plans, and work/school/insurance benefits.

![My perks](screenshots/my-perks.png)

## How it works

1. **My stuff:** tap everything you have, and optionally enter what you pay.
2. **My perks:** every benefit, grouped by category (travel, food, protection…). Each one has a "How to use" line, plus badges for 💎 hidden gems, ⚡ needs activating, and dollar value. Check off the ones you've set up.
3. **Add your own:** add anything missing, with its perks.

The top bar compares **what you pay per year** with **what you can claim back in credits**.

## Privacy

There's no backend and no account. Everything is saved in your browser's `localStorage`. Use **Export my data** to back it up or move it to another device.

## Run it

No build step. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

**Host it free on GitHub Pages:** go to Settings → Pages, choose "Deploy from a branch", then pick `main` and `/ (root)`.

## Editing the catalog

All cards, memberships, and perks live in [`data.js`](data.js). Each perk has `title`, `detail`, `how`, `cat`, `kind`, plus optional `value` (estimated $/yr), `enroll` (must activate), and `hidden` (most people miss it).

> ⚠️ Benefits change often. The catalog was last reviewed December 2026. Always confirm with the provider before relying on a perk, especially insurance coverage.
