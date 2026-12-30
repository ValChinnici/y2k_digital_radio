# Y2K Digital Radio

A web radio player in a single HTML file, with the look of a classic 90s desktop music player. No server, no account, no install.

![Mars base skin](docs/mars.png)

## Use it

Download `y2k-digital-radio.html`, open it in Chrome or Safari and press play.

- **Stations:** a UK starter list, plus stations by country and region from [Radio Browser](https://www.radio-browser.info/), a free community directory. Star a station to keep it in your list. A-Z sorts every list.
- **Song title and artist** where the station shares them with browsers.
- **Ten-band equaliser and visualiser** where the station allows audio processing.
- **Nine built-in skins:** Graphite, Walnut, Lagoon, Night bus, Pocket 89, Reef, Mars base, Pizzeria and Haunted manor.
- **Your own skins:** Load skin opens classic Winamp `.wsz` files. They stay in your browser.

Keys: `Z` previous, `X` play, `V` stop, `B` next, `R` random, `F` keep, `S` next skin, `A` A-Z.

| Reef | Pizzeria | Haunted manor |
| --- | --- | --- |
| ![Reef](docs/reef.png) | ![Pizzeria](docs/pizza.png) | ![Haunted manor](docs/manor.png) |

## Change it

Edit `src/player.src.html`, then run `python3 build.py`. The built-in station list is `LIST` in that file.

Tests use simulated stations: `npm install`, `npx playwright install chromium`, then `npm test`. They print results to read, and save screenshots in `test/out`.

## Before you put it online

- The streams belong to the broadcasters. Playing in a browser is not permission to republish them, so check each station's terms first.
- Skins from other people are not included, and their artwork is usually not free to redistribute.
- Stream addresses change, and some stations limit listening by country.

## Credits

- Inspired by [Spotifast](https://spotifast.rocks/winamp/) ([code](https://github.com/crmne/spotifast)), a Spotify client with a Winamp look, and by the [Winamp Skin Museum](https://skins.webamp.org/). No code or artwork from either is included: the built-in skins are original.
- Fonts: Silkscreen and VT323, under the SIL Open Font License 1.1 (`src/fonts`).
- The `.wsz` sprite positions were checked against [Webamp](https://github.com/captbaritone/webamp) (MIT).
- Not affiliated with Winamp or any radio station.

## Licence

The code and the built-in skins are under the [MIT licence](LICENSE). The two fonts, also embedded in `y2k-digital-radio.html`, stay under the SIL Open Font License 1.1. The licence does not cover the radio streams, which belong to the broadcasters.
