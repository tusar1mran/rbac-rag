---
title: Rust Remote Desktop — Low-Latency Remote Control
department: Developer Portfolio
---
## Overview
A lightweight remote desktop for controlling a home PC from another PC or an Android phone, over a Tailscale (WireGuard) network or a pairing-ID relay. Rust host agent and viewer, Android client, relay server and a landing page.

## Highlights
- Direct peer-to-peer connection over Tailscale with no port forwarding, secured by a SHA-256 pre-shared token handshake
- Screen capture and streaming with remote mouse, keyboard, scroll and clipboard sync
- egui viewer showing FPS and round-trip latency; Android client with gesture controls and quality modes
- Sub-50 ms input response is the project's target on a direct route, not a measured result
- Windows executable is unsigned, so SmartScreen shows a warning

## Tech stack
Rust, tokio, egui, Android, Tailscale, Docker, Next.js, GSAP

## Links
Live site: https://rust-remote-pc-landing.vercel.app
Source code: https://github.com/Tushar8640/rust-remote-pc
Portfolio page: https://tusharimran.vercel.app/projects/rust-remote-desktop
