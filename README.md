# nolffan.github.io

The project site for [shogosrc](https://github.com/nolffan/shogosrc),
[blood2src](https://github.com/nolffan/blood2src),
[kisssrc](https://github.com/nolffan/kisssrc),
[nolfsrc](https://github.com/nolffan/nolfsrc),
[avp2src](https://github.com/nolffan/avp2src),
[diehardsrc](https://github.com/nolffan/diehardsrc),
[nolf2src](https://github.com/nolffan/nolf2src),
[cjacksrc](https://github.com/nolffan/cjacksrc),
[tron20src](https://github.com/nolffan/tron20src),
[lithtools](https://github.com/nolffan/lithtools) and, beyond LithTech,
[dfsrc](https://github.com/nolffan/dfsrc).

A [Jekyll](https://jekyllrb.com) site: GitHub Pages builds it from this
branch on every push, so there is nothing to build by hand.

| File | What it holds |
|---|---|
| `index.md` | the header, "The approach" cards, the closing sections (Markdown body) and the footer |
| `_projects/*.md` | one file per project: its section's text (Markdown body), and in the front matter its title, screenshots and progress figures; `order` sets where it appears |
| `_config.yml` | the site's title and description |
| `_layouts/default.html` | the page template |
| `style.css`, `img/` | the styling and the screenshots |

The homepage is a timeline of the LithTech games, in release order
(`order`), numbered File 00 onward. A project with `annex: true` (dfsrc) is
not a LithTech game: it comes after the timeline, under the "Beyond
LithTech" divider (`annex:` in `index.md`), as Annex A1, A2 and so on.

A project with `tools:` in its front matter (lithtools) is shown as a grid of
cards; one with `progress:` gets the progress panel. The progress figures
are copied by hand from the Progress table in each project's README.

To preview locally (needs Docker): `make serve`, then open
<http://localhost:4000>. `make build` builds into `_site/`.
