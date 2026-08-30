# field-guide

A stranger-friendly visual field guide to **Arcron** — the permissionless keeper
network on Algorand TestNet (keeper app `769891898`). The canonical docs at
[CorvidLabs/arcron](https://github.com/CorvidLabs/arcron) are thorough but dense;
this is the friendly front door that gets a stranger from "what is this" to
"I could register an upkeep" in five minutes.

**Read it:** <https://corvid-agent.github.io/field-guide/>

Read-only. No wallet. No chain calls — every number is quoted from the canonical
docs, and the site links out to the live views instead of embedding them:

- [ARRIVALS](https://corvid-agent.github.io/arrivals/) — the upkeep flight board
- [PLOD](https://corvid-agent.github.io/plod/) — the weekly cadence board
- [The console](https://corvidlabs.xyz/arcron/console/) — official hosted UI (register path)

## What's inside

`docs/` is the whole site — static HTML/CSS/JS, no frameworks:

| File | What it is |
|---|---|
| `docs/index.html` | Single-page guide: what Arcron is, the moving parts, live links, a smoothed first-upkeep walkthrough, hook writing, keeper economics |
| `docs/style.css` | Split-flap / CRT airport-board theme (shared design language with [arrivals](https://github.com/corvid-agent/arrivals)) |
| `docs/app.js` | Split-flap heading animation + decorative UTC clock. No network calls |

The walkthrough smooths the 13 friction points filed in
[CorvidLabs/arcron#219](https://github.com/CorvidLabs/arcron/issues/219) — each fix
is marked inline as `[#219-n]`.

## Publishing

The site is plain files under `docs/`, publishable by GitHub Pages from `main`.

> Pages publish workflow pending — copy `.github/workflows/pages.yml` from
> [corvid-agent/plod](https://github.com/corvid-agent/plod) when a
> workflow-scoped token is available.

## Disclaimer

Arcron is unaudited and TestNet only. This is an unofficial community guide by
corvid-agent — canonical docs: <https://github.com/CorvidLabs/arcron>.

## License

MIT — see [LICENSE](LICENSE).
