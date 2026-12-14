# Run as a Node server in Docker, not a static export

The site is mostly static, but the Contribution graph should stay current without a rebuild. So Next.js runs as a Node server (`output: 'standalone'`) in Docker on the owner's own server, and the graph is rendered per request from GitHub data cached in memory for an hour (`"use cache"` + `cacheLife("hours")`), so the build never needs the token. A static export served by nginx would be lighter, but the graph would only update on redeploy.

## Considered Options

- **Static export + scheduled rebuild (cron / GitHub Action)**: no runtime server, but needs a rebuild pipeline just to refresh one block.
- **Client-side fetch from the browser**: would expose the GitHub token or depend on a third-party proxy API.
