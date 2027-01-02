---
title: Atria
slug: atria
lang: id
description: Platform concierge dan wayfinding avatar VRM multi-booth — satu server melayani banyak kiosk touchscreen, tiap booth punya avatar 3D, chat LLM, dan floorplan interaktif.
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

Atria adalah platform concierge dan wayfinding avatar VRM multi-booth untuk mall, kampus, rumah sakit, bandara, dan pameran. Satu server gateway melayani banyak kiosk touchscreen — tiap booth punya lokasi lantai, orientasi, avatar 3D VRM, chat LLM, dan floorplan SVG interaktif dengan pin "Anda di Sini".

**Status:** `Belum rilis — aktif dikembangkan` (repo privat, Des 2026).

## Highlight

- Fleet multi-booth: satu server, dengan lantai, zona, koordinat, orientasi, dan idle timeout per booth.
- Wayfinding sadar-lokasi: gateway menyuntikkan posisi booth ke prompt dan menampilkan pin khusus booth di floorplan.
- Avatar VRM native browser dengan `@pixiv/three-vrm`: napas idle, kedip, emosi, dan lip-sync viseme.
- Output `ui_card` multimodal — kartu tenant, lantai, promo, parkir, dan FAQ yang di-hydrate dari `VenueProvider`.
- Mode demo zero-key dengan paket venue demo bawaan.

## Tech stack

TypeScript, React 19, Vite, Three.js, `@pixiv/three-vrm`, Tailwind CSS 4, kiosk gateway (Bun + Elysia), dokumentasi Docusaurus, pnpm workspaces, Docker.
