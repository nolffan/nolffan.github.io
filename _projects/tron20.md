---
order: 9
slug: tron20
nav: Tron 2.0
title: Tron 2.0
subtitle: Update 2 (v1.030) · 2003
engine: LithTech Jupiter
repo: tron20src
status: Playable
status_kind: good

gallery:
  - { src: /img/tron20-00-main-menu.jpg, caption: "The main menu", alt: "The main menu" }
  - { src: /img/tron20-01-title-sequence.jpg, caption: "The title sequence", alt: "The title sequence: the TRON 2.0 logo in a blue grid" }
  - { src: /img/tron20-02-email-script.jpg, caption: "A simple email script", alt: "A cut-scene: green-lit programs seize a program: 'I'm just a simple email script!'" }
  - { src: /img/tron20-03-digitizing.jpg, caption: "Digitizing", alt: "A cut-scene: Jet is digitized in the ENCOM laboratory" }
  - { src: /img/tron20-04-spawn.jpg, caption: "So you are a User", alt: "The first level: a round chamber with doorways, after Jet's arrival: 'So you are a User ... Fascinating.'" }
  - { src: /img/tron20-05-lightcycle-foyer.jpg, caption: "The light cycle arena", alt: "A red-lit hall in front of the light cycle arena" }
  - { src: /img/tron20-06-lightcycles.jpg, caption: "Light cycles", alt: "A light cycle race on a glowing grid, with the trails of the cycles" }
  - { src: /img/tron20-07-combat.jpg, caption: "Combat", alt: "Combat: two red programs hit by the energy claw" }

# From the table in tron20src's progress/README.md.
progress:
  total: 87.8
  note: 32,502 of 36,975 functions · retail Update 2
  bars:
    - { name: Tron.exe, pct: 99.1 }
    - { name: server.dll, pct: 98.3 }
    - { name: Lithtech.exe, pct: 96.2 }
    - { name: Object.lto, pct: 85.7 }
    - { name: CShell.dll, pct: 81.7 }
---

Monolith never released Tron 2.0's source. It was built from the same tree
as NOLF 2, so this project starts from NOLF 2's source release, the Tron
code in the 2006 LithTech Jupiter distribution, and our NOLF 2 engine — and
brings each function to what the retail binaries are, compiled with Visual
C++ 6 under Wine.

#### Modern build

- Widescreen and FOV, with an option to keep 4:3 cinematics
- Borderless window mode, up to 8× AA and 16× AF
- XInput controller support
- Raw mouse input
- High frame rates that play correctly
- Our own Bink player on FFmpeg
- Multiplayer backed by [333networks](https://333networks.com)
