---
order: 2
slug: blood2
nav: Blood II
title: Blood II
subtitle: The Chosen, with The Nightmare Levels · 2.1 (Europe) · 1998/1999
engine: LithTech 1.0
repo: blood2src
status: Work in progress · playable
status_kind: warn

# From the table in blood2src's progress/README.md.
progress:
  total: 84.6
  note: 12,613 of 14,604 functions · retail 2.1 and The Nightmare Levels
  bars:
    - { name: CShell.dll, pct: 99.9 }
    - { name: NMCShell.dll, pct: 99.9 }
    - { name: BLOOD2.EXE, pct: 98.9 }
    - { name: Object.lto, pct: 97.8 }
    - { name: NMObject.lto, pct: 97.7 }
    - { name: SERVER.DLL, pct: 71.0 }
    - { name: CLIENT.EXE, pct: 59.9 }
    - { name: D3D.REN, pct: 29.6 }
    - { name: SOFT.REN, pct: 22.9 }
---

Blood II and its expansion, The Nightmare Levels. Monolith released Blood
II's game code in 1999, but never the engine: it is reconstructed from the
retail binaries, function by function, together with our Shogo — both run
on LithTech 1.0 — compiled with Visual C++ 5.0 and Intel C/C++ under Wine.

#### Modern build

- Widescreen and FOV, with an option to keep 4:3 cinematics
- Borderless window mode and up to 16× AF
- XInput controller support
- Raw mouse input
- High frame rates that play correctly
- Open-source audio and video, with [OpenMiles](https://github.com/maci0/openmiles) and FFmpeg
- Music that plays on modern Windows, Wine and Proton
- Multiplayer backed by [333networks](https://333networks.com)
