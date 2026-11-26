# Give Me Money Back — website starter

A mobile-friendly UK consumer complaint-letter website. It includes a working browser-based letter generator, copy/download/print actions, UK consumer-rights signposting, FAQ, privacy and terms starter pages, plus an optional Cloudflare Pages Function for AI-generated drafts.

## Run locally
Open `index.html` in a browser. The basic generator works without an account, API key or server.

## Deploy free with Cloudflare Pages
1. Create a Cloudflare account.
2. Create a GitHub repository and upload the contents of this folder (the `index.html` file must be at the repository root).
3. In Cloudflare Dashboard choose **Workers & Pages → Create → Pages → Connect to Git**.
4. Select the repository. Framework preset: **None**. Build command: leave blank. Build output directory: `/`.
5. Deploy. Cloudflare will provide a `*.pages.dev` address. Add a custom domain later if wanted.
6. The `functions/api/complaint.js` file is deployed automatically as a Pages Function when the project is connected to Git.

## Optional AI drafting
The site works without AI. To enable the AI endpoint, set these in Cloudflare Pages → Settings → Variables and Secrets:
- `AI_API_KEY` — secret API key for the chosen compatible provider
- `AI_MODEL` — model name supported by that provider
- `AI_API_URL` — optional; defaults to `https://api.openai.com/v1/chat/completions`

Never put an API key in `app.js`, `index.html` or any browser-side file. The endpoint sends the submitted complaint details to the configured AI provider. Review the provider's privacy and data-processing terms before enabling it.

## Payments / monetisation
No payment collection is active in this starter. Stripe requires an account, verified business details, product/pricing decisions and secret keys. Do not collect payment until those are configured. For a first launch, consider keeping the core letter generator free and testing demand before introducing a paid feature. If adding Stripe, implement Checkout via a server-side Cloudflare Function and store Stripe secrets only as Cloudflare secrets. Never handle or store card numbers yourself.

## Before launch — essential checklist
- Replace the operator placeholders in `privacy.html` and `terms.html`.
- Decide whether AI drafting is enabled and update the privacy notice accordingly.
- Check every legal statement and link, and have the site terms/privacy reviewed for your circumstances.
- Test on mobile and desktop, including letter generation, copy, download and print.
- Add a contact address and an accessible support route.
- Add a cookie notice/consent controls if you later add non-essential cookies or tracking.
- Set up a custom domain if required.

## Important limitations
This is a deployable starter, not a live hosted website. It does not currently connect to Stripe, store user accounts, retain complaint histories or provide legal advice. The default letter generator is template-based and works entirely in the browser. AI drafting is optional and requires the operator's own API account and configuration.
