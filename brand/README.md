# Brand

![Scouting Commons banner](banners/scouting-commons.png)

## Logo

- [`logo.svg`](logo.svg), a lit tent between curly braces, is for Scouting Commons itself and its developer projects.
- [`logo-tent.svg`](logo-tent.svg), the tent alone, is for projects volunteers use, such as Scouting411.

The projects are unofficial, so keep Scouting America's marks, including the fleur-de-lis, out of anything that stands for Scouting Commons.

## Colors

| Color        | Hex       | Use                                 |
| ------------ | --------- | ----------------------------------- |
| Forest green | `#1d5c3f` | Logo, buttons, links, README badges |
| Deep green   | `#16432f` | Banner and image backgrounds        |
| Light green  | `#7acda3` | Buttons and links in dark mode      |
| Tent light   | `#f2a541` | The tent's door in the logo         |
| Pale amber   | `#f2b866` | Secondary text on deep green        |

## Fonts

All three are free under the Open Font License.

| Font                                                               | Use             |
| ------------------------------------------------------------------ | --------------- |
| [National Park](https://fonts.google.com/specimen/National+Park)   | Names, headings |
| [Public Sans](https://fonts.google.com/specimen/Public+Sans)       | Text            |
| [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) | Code            |

## Images

- [`banners/`](banners/): the banner at the top of each README. READMEs load them from this repo's `main` branch, so an update here reaches all of them.
- [`social-previews/`](social-previews/): the image a repo's link shows when shared. Upload it in the repo's settings, under **Social preview**.
- [`topo.svg`](topo.svg): the contour lines behind both.

To add a project or change an image, edit [`draw-images.ts`](draw-images.ts), then run this in `brand/` (requires Node.js 26+ and pnpm):

```sh
pnpm install
pnpm draw
```
