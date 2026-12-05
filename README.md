# GLOBALRATE — starter project

A zero-cost-first global markets dashboard built with React + Vite.

## Included in this starter
- Responsive dashboard UI
- Currency converter using Frankfurter reference rates (`api.frankfurter.app`)
- Public Binance WebSocket ticker streams for BTC, ETH, SOL and BNB
- Watchlist toggles and market category filters
- Explicit source and data-availability labels
- Demo chart clearly marked as illustrative (not market history)

## Important data limitations
- Frankfurter provides reference exchange rates, not tick-by-tick FX prices.
- Binance public streams cover only the selected crypto symbols in this starter.
- Metals, equities, indices and other commodities are placeholders until a data provider's terms explicitly permit commercial redistribution/display.
- Do not label delayed/reference prices as live. Do not use any provider feed for an ad-supported public website until its commercial display and redistribution terms are checked.
- The chart in this starter is illustrative sample data and must be replaced with verified historical market data before launch.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy to Cloudflare Pages
1. Push this folder to a GitHub repository.
2. In Cloudflare Pages, connect the repository.
3. Build command: `npm run build`
4. Build output directory: `dist`
5. Deploy. A `*.pages.dev` address is assigned if available.

## Before production / AdSense
- Verify each provider's current commercial use, attribution, caching and redistribution terms.
- Replace the illustrative chart with real licensed history or remove it.
- Add complete About, Contact, Privacy, Terms and methodology pages.
- Add robust localization (the selector is a UI starter, not full translation yet).
- Add tests, error handling, rate limiting and accessibility review.
- Add Google Analytics/Search Console only after configuring consent/privacy appropriately.
- Apply for AdSense only after the site has substantial original utility and complete policy pages.
