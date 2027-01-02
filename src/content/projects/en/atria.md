---
title: Atria
slug: atria
lang: en
description: Multi-booth VRM avatar concierge and wayfinding platform — one server for many touchscreen kiosks, each with a 3D avatar, LLM chat, and interactive floorplan.
thumbnail: /media/projects/atria/kiosk.webp
author: Alvin Leonardo
date: 2026-12-22
status: unreleased
categories:
  - web
  - ai
tags:
  - typescript
  - react
  - threejs
  - llm
  - tailwindcss
  - vite
  - docker
---

Atria is a multi-booth VRM avatar concierge and wayfinding platform for malls, campuses, hospitals, airports, and exhibitions. One gateway server powers many touchscreen kiosks — each booth has its own floor location, orientation, 3D VRM avatar, LLM chat, and interactive SVG floorplan with a "You Are Here" pin.

**Status:** `Unreleased — active development` (private repository, Dec 2026).

## Highlights

- Multi-booth fleet: one server, with per-booth floor, zone, coordinates, orientation, and idle timeout.
- Location-aware wayfinding: the gateway injects each booth's position into the prompt and renders booth-specific pins on the floorplan.
- Browser-native VRM avatars with `@pixiv/three-vrm`: idle breathing, blinking, emotions, and lip-sync visemes.
- Multimodal `ui_card` output — tenant, floor, promo, parking, and FAQ cards hydrated from a `VenueProvider`.
- Zero-key demo mode with a bundled demo venue pack.

## Tech stack

TypeScript, React 19, Vite, Three.js, `@pixiv/three-vrm`, Tailwind CSS 4, kiosk gateway (Bun + Elysia), Docusaurus docs, pnpm workspaces, Docker.
