---
order: 1
slug: shogo
nav: Shogo
title: Shogo
subtitle: Mobile Armor Division · 2.2 (Europe) · 1998
engine: LithTech 1.0
repo: shogosrc
status: Work in progress · playable
status_kind: warn

# From the table in shogosrc's progress/README.md.
progress:
  total: 78.8
  note: 8,986 of 9,386 functions · retail 2.2
  bars:
    - { name: CShell.dll, pct: 100.0 }
    - { name: Object.lto, pct: 100.0 }
    - { name: Shogo.exe, pct: 99.5 }
    - { name: server.dll, pct: 86.5 }
    - { name: Client.exe, pct: 81.9 }
    - { name: d3d.ren, pct: 24.8 }
    - { name: soft.ren, pct: 22.8 }
---

The first LithTech game. Monolith released Shogo's game code in 1999, but
never the engine, and no LithTech 1.x engine source is known — so the
engine is reconstructed from the retail binaries, with the 1998 LithTech
SDK and Blood II beside it.

The game code is already byte-identical in every function.

#### Modern build

- Widescreen and FOV, with an option to keep 4:3 cinematics
- Borderless window mode and up to 16× AF
- XInput controller support
- Raw mouse input
- High frame rates that play correctly
- Open-source audio and video, with [OpenMiles](https://github.com/maci0/openmiles) and FFmpeg
- Music that plays on modern Windows, Wine and Proton
- Multiplayer backed by [333networks](https://333networks.com)
