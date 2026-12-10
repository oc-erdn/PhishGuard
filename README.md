# PhishGuard
A local-first educational URL risk indicator analyzer. No backend, tracking, URL fetching, DNS lookup or reputation API. It parses HTTP(S) URLs and reports ten explainable structural indicators. A low score is **not** a safety verdict; the weights are unvalidated heuristics, not phishing probabilities. Legitimate URLs can trigger flags and malicious URLs can avoid them. Never open a link merely because this tool reports few indicators.

## Run locally
```sh
npm install
npm run dev
npm test
npm run build
```
Deploy to Vercel using Vite preset and `dist` output. No environment variables needed.

## Architecture
`engine.js`: pure URL parser and heuristic rules. `src.js`: DOM rendering using textContent, not HTML interpolation. `engine.test.js`: Node built-in tests. `index.html` and `style.css`: responsive dashboard.

## Privacy and limitations
Input stays in browser memory while in use; the app does not persist or transmit URLs. Hosting still receives ordinary page requests. Do not paste secret-bearing URLs. No live site inspection, redirects, domain registration age, TLS certificate checks, or malware detection. Internationalized domains, IP addresses and non-default ports may be legitimate. No external assets or analytics.

## Next steps
Evaluate against labeled datasets, measure false positives/negatives, add public-suffix parsing and optional privacy-conscious reputation lookup only with informed consent.
