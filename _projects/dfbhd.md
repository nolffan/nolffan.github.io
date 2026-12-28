---
# Not a LithTech game: shown after the timeline, as an annex (A1, A2...),
# in `order` among the annex's projects.
annex: true
order: 1
slug: dfbhd
nav: Black Hawk Down
title: "Delta Force: Black Hawk Down"
subtitle: With the Team Sabre expansion · V1.5.0.11 (USA) · 2003/2004
engine: NovaLogic engine
repo: dfsrc
status: Work in progress · playable
status_kind: warn

gallery:
  - { src: /img/dfbhd-00-main-menu.jpg, caption: "The main menu", alt: "The main menu of Team Sabre, 4:3 in the centre" }
  - { src: /img/dfbhd-01-gunner.jpg, caption: "Marka Breakdown", alt: "Marka Breakdown: on the .50 cal of a Humvee in the relief convoy" }
  - { src: /img/dfbhd-02-sniper-and-heli.jpg, caption: "Marka Breakdown", alt: "Marka Breakdown: a sniper rifle, and a Black Hawk at the pickup point" }
  - { src: /img/dfbhd-03-gunsights.jpg, caption: "River Raid", alt: "River Raid: the iron sight of the M16/203" }
  - { src: /img/dfbhd-04-gasoline-alley.jpg, caption: "Gasoline Alley", alt: "Gasoline Alley: the .50 cal at night" }
  - { src: /img/dfbhd-05-on-boat.jpg, caption: "Bandit's Crossing", alt: "Bandit's Crossing: on the boat to the dock" }
  - { src: /img/dfbhd-06-hanger.jpg, caption: "Kharg Island Oil Terminal", alt: "Team Sabre, Kharg Island Oil Terminal: the briefing at the hangar" }
  - { src: /img/dfbhd-07-on-rib.jpg, caption: "Boroud Oil Drilling Platform", alt: "Team Sabre, Boroud Oil Drilling Platform: on a boat at night" }
gallery_caption: The modern build at 3840×2160, Hor+ widescreen.

# From the table in dfsrc's progress/README.md.
progress:
  total: 50.9
  note: 10,539 of 12,745 functions · retail V1.5.0.11 and Team Sabre
  bars:
    - { name: dfbhdmed.exe, pct: 54.5 }
    - { name: dfbhd.exe, pct: 52.1 }
    - { name: dfbhdlc.exe, pct: 51.7 }
---

NovaLogic's Delta Force: Black Hawk Down and its expansion, Team Sabre. No
source was ever released, so the game — its engine included, in one
executable — is reconstructed from the retail binaries, function by
function. The LAN client, the mission editor and the mod tools are rebuilt
beside it.

#### Modern build

- Widescreen and FOV, with the movies, menus and briefings kept at 4:3
- Borderless window mode, up to 8× AA and 16× AF
- XInput controller support
- Raw mouse input
- High frame rates, with the game's speed unchanged
- Open-source video and sound, with FFmpeg and SDL2
- About 170 retail bugs fixed
