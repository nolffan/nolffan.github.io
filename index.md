---
layout: default

hero:
  kicker: Classified · For preservation purposes
  title: The LithTech games, rebuilt from source.
  lede: >-
    We reconstruct the LithTech games of 1998 to 2003, and the engine they
    run on, so that every executable and DLL compiles back to the exact
    bytes that shipped, with the original compilers. Then we build a
    *modern* edition on top: widescreen, controllers, restored
    multiplayer, open-source middleware, and the retail bugs fixed.

approach:
  title: The approach
  cards:
    - title: Byte for byte
      text: >-
        Each function is written so the period compiler — Visual C++ 6,
        .NET 2003, Intel C/C++ — turns it into exactly the retail machine
        code.
    - title: Two builds
      text: >-
        **Legacy** is the game as it shipped, bugs and all — a faithful
        record. **Modern** is the same source with fixes and new features.
    - title: No game data
      text: >-
        The repositories contain source only. Public releases come with
        install scripts that copy the data out of *your own* disc images,
        checking every file against verified redump.org checksums.
    - title: Plays today
      text: >-
        Builds run under Wine and Proton on Linux and the Steam Deck, on
        macOS through CrossOver, and natively on Windows.

# Games on other engines, after the timeline (projects with `annex: true`).
annex:
  kicker: Annex
  title: Beyond LithTech
  text: >-
    The same work on games of the era that run on other engines: every
    binary rebuilt to the retail bytes, with a modern build on top.

footer: >-
  Not made or supported by Monolith Productions, or by any of the games'
  developers or publishers. No game data is hosted
  here — you need your own copies of the games.
---

## With thanks

1. **Monolith Productions**, for the games, and for releasing their source.
2. **Third Law Interactive**, **Piranha Games**, **Fox Interactive** and
   **NovaLogic**, for KISS Psycho Circus, Primal Hunt, Die Hard: Nakatomi
   Plaza and Delta Force: Black Hawk Down.
3. **LithTech, Inc.** (later **Touchdown Entertainment**), for the Jupiter
   engine.
4. [**StenApp**](https://github.com/StenApp), for an in-depth knowledge of
   all things NOLF and LithTech.
5. **HeyThereCoffeee (haekb)**, for the
   [NOLF](https://github.com/haekb/nolf1-modernizer) and
   [NOLF 2](https://github.com/haekb/nolf2-modernizer) Modernizers.
6. [**ChthonVII**](https://github.com/ChthonVII/nolf1-modernizer) and
   **Daniel Gibson**, for their Modernizer fixes.
7. [**333networks**](https://333networks.com), whose master server brings the
   internet server lists back to life.
8. [**OpenMiles**](https://github.com/maci0/openmiles), the open
   reimplementation of the Miles Sound System.
9. [**FFmpeg**](https://ffmpeg.org), which our Bink and Smacker players are
   built on.
10. [**SDL**](https://www.libsdl.org), which our Delta Force build's sound
   goes through.
11. **Wine**, **Proton** and **DXVK**, which run the games on Linux and the
   Steam Deck.
12. **redump.org** and **archive.org**, for verifying and keeping the discs.
