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

gallery:
  - { src: /img/blood2-00-main-menu.jpg, caption: "The main menu", alt: "The main menu" }
  - { src: /img/blood2-01-handgun.jpg, caption: "A courtyard at night", alt: "With a handgun, in a dark gothic courtyard at night" }
  - { src: /img/blood2-02-combat.jpg, caption: "A portal", alt: "A fight in a yard at night: an assault rifle fires at an enemy beside a green portal" }
  - { src: /img/blood2-03-orb.jpg, caption: "A ball of energy", alt: "A ball of blue energy flies down a concrete corridor" }
  - { src: /img/blood2-04-nightmare-cutscene.jpg, caption: "The Nightmare Levels: a cut-scene", alt: "The Nightmare Levels, a cut-scene: Caleb sits in the light of a fire" }
  - { src: /img/blood2-05-nightmare-ice.jpg, caption: "The Nightmare Levels: ice", alt: "The Nightmare Levels: a knife in hand, beside ice floes and stone walls at night" }
  - { src: /img/blood2-06-tunnels.jpg, caption: "The steam tunnels", alt: "In the steam tunnels: an enemy hits the player, and the screen goes red" }
  - { src: /img/blood2-07-final.jpg, caption: "The finale", alt: "A cut-scene: Caleb looks up at three people who hang in the air among flames" }

# From the table in blood2src's progress/README.md.
progress:
  total: 88.4
  note: 12,783 of 14,682 functions · retail 2.1 and The Nightmare Levels
  bars:
    - { name: CShell.dll, pct: 99.9 }
    - { name: NMCShell.dll, pct: 99.9 }
    - { name: BLOOD2.EXE, pct: 98.9 }
    - { name: Object.lto, pct: 97.8 }
    - { name: NMObject.lto, pct: 97.7 }
    - { name: SERVER.DLL, pct: 71.0 }
    - { name: CLIENT.EXE, pct: 59.9 }
    - { name: D3D.REN, pct: 74.1 }
    - { name: SOFT.REN, pct: 36.7 }
---

Blood II and its expansion, The Nightmare Levels. Monolith released Blood
II's game code in 1999, but never the engine: it is reconstructed from the
retail binaries, function by function, together with our Shogo — both run
on LithTech 1.0 — compiled with Visual C++ 5.0 and Intel C/C++ under Wine.

#### Modern build

- Direct3D 9 renderer in 32-bit colour, up to 8× AA and 16× AF
- Widescreen and FOV, with an option to keep 4:3 cinematics
- Borderless window mode, and a HUD and menus that scale up to 4K
- XInput controller support
- Raw mouse input and WASD controls
- High frame rates that play correctly
- Cutscenes and movies that you can skip
- Open-source audio and video, with [OpenMiles](https://github.com/maci0/openmiles) and FFmpeg
- Music that plays on modern Windows, Wine and Proton
- Multiplayer backed by [333networks](https://333networks.com)
- No disc check, and settings and saves kept in the game's own folder
- About 90 retail bugs fixed
