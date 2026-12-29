# GameFix marketing and legal site

Static HTML and CSS for the apex domain **gamefix.ca**. No build step.

The Capacitor/Vite app in the repository root is hosted separately at [https://app.gamefix.ca](https://app.gamefix.ca). This folder is only the public marketing and legal site.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | GameFix home, four platforms, open-the-app button, store badges marked Coming soon |
| `privacy.html` | Privacy policy for store listings |
| `terms.html` | Terms of use |
| `support.html` | Support, contact, and FAQ |
| `delete-account.html` | Public account-deletion URL (required by Google Play) |
| `styles.css` | Shared dark GameFix theme |

The header and home hero use the umbrella GameFix wordmark (`assets/gamefix-wordmark.png` and `assets/gamefix-wordmark-800.png`). Platform cards keep the existing Bets, Esports, Games, and Gifts shields copied from `public/`.

## Hosting on AWS Amplify

1. Create an Amplify app from this repository.
2. Set the **app root** to `site`.
3. Do not add a build. Amplify can serve the folder as static files.
4. If Amplify still asks for build settings, use an empty or no-op build and set the output / publish directory to `.` (the `site` root).
5. Point the apex domain **gamefix.ca** (and `www.gamefix.ca` if used) at this Amplify app.
6. Keep **app.gamefix.ca** on the separate app host.

Any static host that can publish a directory of HTML, CSS, and images will work the same way: document root = `site/`.

## Local preview

From the repository root:

```bash
python3 -m http.server 4174 --directory site
```

Then open `http://localhost:4174`.

## Before store submission

`privacy.html`, `support.html`, `delete-account.html`, and `terms.html` use the placeholder contact address `support@gamefix.ca`. The owner must review that address and the legal text before Google Play, App Store, or Microsoft Store submission.

Copy rule used on this site: write **Play responsibly**. The service is intended for adults **18+**.
