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

gallery:
  - { src: /img/shogo-00-main-menu.jpg, caption: "The main menu", alt: "The main menu" }
  - { src: /img/shogo-01-intro-cutscene.jpg, caption: "The opening cut-scene", alt: "The opening cut-scene: two mechs and a missile truck in the snow, and a message from Lt. Dussault" }
  - { src: /img/shogo-02-dual-guns.jpg, caption: "On foot", alt: "On foot, with two pistols, in a control room: 'Hey, sweetie, you're wanted at MCA Dock S.'" }
  - { src: /img/shogo-03-tanks.jpg, caption: "A battle in the desert", alt: "In a mech: a battle with tanks and mechs in a desert canyon" }
  - { src: /img/shogo-04-blood.jpg, caption: "I'm gonna kick your ass, scumbag", alt: "In a mech: an explosion and blood in an industrial hall: 'I'm gonna kick your ass, scumbag.'" }
  - { src: /img/shogo-05-tanks.jpg, caption: "Tanks in the city", alt: "In a mech: two tanks in a city street, and an explosion" }
  - { src: /img/shogo-06-spider.jpg, caption: "The road tunnel", alt: "In a mech: a spider-like machine in a road tunnel" }
  - { src: /img/shogo-07-mecca.jpg, caption: "The Mecca", alt: "On foot, with two pistols: an alley at night in front of The Mecca" }

# From the table in shogosrc's progress/README.md.
progress:
  total: 80.0
  note: 8,998 of 9,384 functions · retail 2.2
  bars:
    - { name: CShell.dll, pct: 100.0 }
    - { name: Object.lto, pct: 100.0 }
    - { name: Shogo.exe, pct: 99.5 }
    - { name: server.dll, pct: 86.5 }
    - { name: Client.exe, pct: 81.9 }
    - { name: d3d.ren, pct: 24.8 }
    - { name: soft.ren, pct: 36.7 }
---

The first LithTech game. Monolith released Shogo's game code in 1999, but
never the engine, and no LithTech 1.x engine source is known — so the
engine is reconstructed from the retail binaries, with the 1998 LithTech
SDK and Blood II beside it.

The game code is already byte-identical in every function.

#### Modern build

- Direct3D 9 renderer in 32-bit colour, up to 8× AA and 16× AF
- Widescreen and FOV, with an option to keep 4:3 cinematics
- Borderless window mode, and a HUD and menus that scale up to 4K
- XInput controller support, with analog movement
- Raw mouse input and WASD controls
- High frame rates that play correctly
- Cutscenes and movies that you can skip
- Open-source audio and video, with [OpenMiles](https://github.com/maci0/openmiles) and FFmpeg
- Music that plays on modern Windows, Wine and Proton
- Multiplayer backed by [333networks](https://333networks.com)
- No disc check, and settings and saves kept in the game's own folder
- About 80 retail bugs fixed
