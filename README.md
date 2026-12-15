# Lax Vox Voice Guide

The source repository for the **Lax Vox Voice Guide** — an evidence-based, bilingual (English / German) guide to the Lax Vox water-resistance tube technique.

It explains how phonating through a silicone tube into water works, how to set it up, how long to practise, when not to use it, and offers 22 progressive exercises with five ready-to-use routines for singers, speakers and teachers.

> This guide is for education and healthy-voice self-care. It is not medical advice and does not replace an examination by an ENT doctor or a speech-language pathologist.

---

## Architecture & Technology Stack

Same stack as the X32 Field Guide — small, fast and secure, with zero external runtime dependencies:

- **SvelteKit 2 & Svelte 5**: Prerenders every chapter and table to static HTML at build time. Pre-generates Brotli and Gzip compressed assets.
- **Minimal Rust Server (Axum & Tokio)**: Lightweight static file server delivering precompressed assets, strict security headers, and an internal healthcheck endpoint (`/healthz`).
- **Minimal Scratch Container**: Packaged into a hardened, read-only container (~15 MB) running under unprivileged UID `65534:65534`.
- **Zero Trackers & Zero Databases**: No tracking cookies, no client analytics, no external database dependencies.

```
Internet ──443──► Caddy (HTTPS) ──► 127.0.0.1:8092 ──► Container: laxvox-manual ──► Static Musl Server
```

---

## Repository Structure

```
LaxVox-Manual/
├── .github/workflows/
│   └── docker.yml               # CI/CD: Svelte check, Rust tests, GHCR container publication
├── deploy/
│   ├── laxvox-manual.container  # Podman Quadlet systemd unit (/etc/containers/systemd/)
│   ├── laxvox-manual.caddy      # Caddy reverse proxy snippet
│   ├── docker-compose.yml       # Docker Compose alternative deployment
│   └── update.sh                # Pull & restart update script
├── src/
│   ├── main.rs                  # Axum static file server with graceful shutdown
│   ├── config.rs                # Environment configuration (PORT, SITE_DIR, RUST_LOG)
│   ├── headers.rs               # HTTP cache policies and security headers
│   └── healthcheck.rs           # Container healthcheck CLI probe
├── web/
│   ├── content/                 # Chapter markdown, one folder per language (en, de)
│   ├── src/
│   │   ├── lib/                 # Chapter registry, content parser, marked renderer, components, styles
│   │   └── routes/              # Pages (EN at /, DE at /de/), sitemap.xml, robots.txt, search.json
│   ├── static/                  # Favicon, webmanifest, social preview images
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── Cargo.toml                   # Rust dependencies (Axum 0.8, Tokio, Tower-HTTP)
├── Dockerfile                   # Multi-stage build (Node 24 Alpine → Rust Musl → Scratch)
├── .dockerignore
└── .gitignore
```

`private/` holds the source research material and is never committed (see `.gitignore`).

---

## Guide Table of Contents

| Chapter | Title | Focus & Core Content |
|---|---|---|
| **01** | **What Is Lax Vox? Origins & Philosophy** | The name, "form follows function", multichannel biofeedback, from Sovijärvi's glass tubes to Sihvo's silicone tube. |
| **02** | **Equipment, Materials & Tube Care** | 35 cm × 10 mm medical-grade silicone, bottle and water, cleaning, sterilizing, replacing. |
| **03** | **How It Works: Backpressure, Bubbles & Acoustics** | Hydrostatic backpressure, 14–40 Hz bubble massage, transglottal pressure and impact stress, the domino effect. |
| **04** | **Water Depth: Shallow vs. Deep Bubbling** | Why 1–5 cm relaxes and 10–18 cm loads, the depth table, sweet-spot discovery. |
| **05** | **Lax Vox vs. Straws, Glass Tubes, Masks & Trills** | Threshold vs. flow-dependent resistance, diameter vs. length, which tool when. |
| **06** | **What the Research Shows** | Singers, teachers, dysphonia, lesions, aging voice, limits and unproven claims. |
| **07** | **Setup & the Five-Step Protocol** | Bottle, tube, kiss seal, the Sihvo & Denizoglu protocol. |
| **08** | **Dosage, Session Length & the Fatigue Threshold** | 2–5 minutes, 3–5× a day, 1-minute micro-resets, the 10-minute limit. |
| **09** | **Troubleshooting Common Mistakes** | Symptom → cause → immediate fix, self-check list. |
| **10** | **Safety, Contraindications & When to See a Doctor** | Acute inflammation, PEP precautions, AAO-HNS 4-week rule and red flags, aerosols. |
| **11–14** | **Exercise Library (22 exercises)** | Foundation, pitch & range, dynamics & conditioning, carryover into speech & singing. |
| **15** | **Ready-to-Use Training Routines** | Warm-up, cool-down, teacher micro-reset, singer range builder, post-infection return. |
| **16** | **Sources & Further Reading** | Studies, guidelines, manuals and patient leaflets, grouped by topic. |

Every chapter exists in English (`/`) and German (`/de/`); the content lives in `web/content/en` and `web/content/de`. Chapter titles, summaries and categories are registered in `web/src/lib/chapters.ts`.

---

## Local Development

```sh
cd web
npm ci
npm run dev        # http://localhost:5173
npm run check      # Svelte/TypeScript check
npm run build      # static site → web/build (fails on broken links or anchors)

cd ..
cargo run          # serves web/build on http://localhost:8080
cargo test
```

Run the production container locally:

```sh
podman build -t laxvox-manual .
podman run --rm -p 8092:8080 --read-only --cap-drop=all laxvox-manual
curl http://127.0.0.1:8092/healthz   # → ok
```

---

## Deployment

The image is built by GitHub Actions (**Build & publish**) on every push to `main` and published as `ghcr.io/mrjsa/laxvox-manual`. On the server it runs as a Podman Quadlet systemd unit behind Caddy, exactly like the X32 manual:

1. Copy `deploy/laxvox-manual.container` to `/etc/containers/systemd/`, then `sudo systemctl daemon-reload && sudo systemctl start laxvox-manual`.
2. Copy `deploy/laxvox-manual.caddy` to `/etc/caddy/sites/` and reload Caddy.
3. Update later with `update-containers laxvox-manual`.

The full step-by-step guide is `LAXVOX_INSTALL.md` in the Server_Install_Guide repository. The public address is `https://laxvox.mrjsa.com` (set in `SITE_URL`, `web/src/lib/i18n/index.ts`, and in the Caddy file).
