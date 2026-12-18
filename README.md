# SovDash People Intelligence Engine (`sovdash-people-intel-engine`)

Unified automated monitoring and location-verification engine powering **World Leaders (VIPs)**, **Tech & AI Oligarchs**, and **ICC Arrest Warrants** on [app.sovdash.com](https://app.sovdash.com).

## Outputs (`dist/`)
- `dist/vips.json` — Verified World Leaders / VIPs (39 tracked leaders)
- `dist/oligarchs.json` — Verified Tech & AI Leaders (25 tracked executives)
- `dist/icc-warrants.json` — Official ICC Arrest Warrants & location signals

## Usage
```bash
npm run sync          # Sync ICC Warrants + VIPs + Tech Oligarchs
npm run sync:icc      # Sync ICC Warrants only
npm run sync:people   # Sync VIPs & Tech Oligarchs only
npm run verify        # Verify ICC URLs without writing output
```

Automated via GitHub Actions (`.github/workflows/daily-icc-sync.yml`) every 4 hours (`23 */4 * * *`).
