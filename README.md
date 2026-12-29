# irie.frandika.com

Website for [irie](https://github.com/jovanfrandika/irie), the Spotify client
for the terminal. It's a Cloudflare Worker that serves static files.

- `/`: landing page
- `/callback`: OAuth redirect page. Spotify sends the login code here, and the
  page forwards it to irie's local listener at `http://127.0.0.1:<port>/login`
  (the port travels in the OAuth `state`). If irie isn't on the same machine,
  the page shows the URL to paste into the terminal. With PKCE, the code is
  useless without the verifier that never leaves irie.

## Develop / deploy

```sh
npm install
npm run dev      # http://localhost:8787
npm run deploy   # deploys and attaches irie.frandika.com (DNS + TLS are automatic)
```

Pushes to `main` (that is, merged PRs) deploy automatically through
`.github/workflows/deploy.yml`. It needs a `CLOUDFLARE_API_TOKEN` repo secret.

Everything lives in `public/`. There are no build steps, trackers or external requests.

## License

[Apache License 2.0](LICENSE)
