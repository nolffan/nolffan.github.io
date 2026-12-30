---
order: 4
slug: nolf
nav: NOLF
title: No One Lives Forever
subtitle: The Operative · Game of the Year Edition · 2000/2001
engine: LithTech 2.2
repo: nolfsrc
status: Playable
status_kind: good

gallery:
  - { src: /img/nolf-00-main-menu.jpg, caption: "The main menu", alt: "The main menu" }
  - { src: /img/nolf-01-unity-hq.jpg, caption: "UNITY headquarters", alt: "UNITY headquarters" }
  - { src: /img/nolf-02-morocco-monkey-conversation.jpg, caption: "Misfortune in Morocco", alt: "Misfortune in Morocco: a man offers a monkey in a courtyard. Subtitle: 'Sorry, I don't want a monkey.'" }
  - { src: /img/nolf-03-berlin-cutscene.jpg, caption: "Berlin by Night", alt: "Berlin by Night: the gate of the STASI records and research facility, with the mission text" }
  - { src: /img/nolf-04-unexpected-turb-combat.jpg, caption: "Unexpected Turbulence", alt: "Unexpected Turbulence: a fight on board the plane, with the screen red from damage" }
  - { src: /img/nolf-05-inn-combat.jpg, caption: "A fight in an inn", alt: "Two armed men at the end of a panelled corridor in an inn" }
  - { src: /img/nolf-06-boss-fight.jpg, caption: "A boss fight", alt: "A boss fight: an enemy in a lightning shield, with his health bar at the top" }
  - { src: /img/nolf-07-sub-stealth.jpg, caption: "A submarine base", alt: "A submarine base: two guards beyond a corner. Subtitle: 'Well, then, don't count on anybody being here to unload the sub.'" }
gallery_caption: >-
  The modern build, from 3840×2160 screenshots.

# From the Progress table in nolfsrc's README.
progress:
  total: 85.0
  note: 18,408 of 20,143 functions · retail GOTY 1.004
  bars:
    - { name: CShell.dll, pct: 99.0 }
    - { name: Object.lto, pct: 99.0 }
    - { name: NOLF.exe, pct: 98.0 }
    - { name: server.dll, pct: 85.5 }
    - { name: lithtech.exe, pct: 77.1 }
    - { name: d3d.ren, pct: 29.8 }
---

Every binary of the game — the LithTech engine (`lithtech.exe`,
`server.dll`, the `d3d.ren` renderer), the launcher, the dedicated server and
the three game DLLs — compiled from source with the original 2000-era
compilers.

Monolith never released the engine source, so `src/engine/` is a
reconstruction written to recompile to the retail machine code. The game code
is Monolith's own v1.003 source release, with the Game of the Year changes
reconstructed from the retail DLLs.

#### Modern build

- Direct3D 9 renderer, widescreen, AA and anisotropic filtering
- XInput controller support
- High frame rates that play correctly
- Open-source audio and video, with [OpenMiles](https://github.com/maci0/openmiles) and FFmpeg
- Fixes and features from the NOLF Modernizer, reimplemented in source
- Bundled DirectMusic, so the music plays under Wine and Proton
- Multiplayer backed by [333networks](https://333networks.com)
