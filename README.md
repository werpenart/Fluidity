**English** · [Українська](README.uk.md) · [Русский](README.ru.md)

![Fluidity — a mobile interface for Lampa](assets/cover.jpg)

# Fluidity

**A mobile interface for [Lampa](https://github.com/yumata/lampa).** The plugin redraws Lampa for phones: a new home screen with a slider, its own online page with a trailer, ratings and related titles, a bottom bar, a side menu, search, notifications and settings. Everything is built from Figma mockups, pixel for pixel on a 402×874 screen.

It turns on only on phones. On TVs and desktops Lampa stays as it was.

<!-- whats-new:start -->
## What's New

Current version: **0.3.58**

**0.3.58**
- Home slider changes more often: a pool of up to 20 trending movies and 10 new series, and each launch shows a random 6 + 4 of them. The pool is cached, so the slider still appears instantly; the fresh pool from TMDB is used on the next launch.
- New setting "Slider on Home" in Fluidity → Home. Turning it off brings back Lampa's own "Now watching" row right away.

**0.3.57**
- Faster online page with long lists (One Piece, 1000+ episodes): the page redraws at most every 120 ms, not while it is hidden behind another page, and episodes outside the chosen range are not redrawn. The tab bar no longer stalls after switching sources and voice-overs there.
- Tab bar and header taps are no longer swallowed right after the plugin itself scrolls the page (a tab sometimes needed a second tap).

**0.3.53–0.3.56**
- New Favorites page from the mockup: Bookmarks, Like and Later tabs with counters, Movies and Series rows with an All button, and an empty state with an Update button. Lists and cards are Lampa's own; tapping a card opens it as on Home.
- Cards show Lampa's bookmark / like / later icons as a column of glass circles at the bottom right of the poster (not in Continue watching).
- Saved cards without a genre (bookmarks, history) get it from TMDB.
- Favorites: an empty list (no bookmarks, likes or later) has no tab chip.
- Card favorite icons: no blurred plate from Lampa behind the column of circles on iOS and in browsers.
- Card favorite icons are the exact ones from the mockup: bookmark 16 px, heart and clock 12 px in a 24 px circle.
- Favorites: the All button appears only when a row has more than two titles (more than fit on screen).

Full history: [CHANGELOG.md](CHANGELOG.md).
<!-- whats-new:end -->

## Install

**Settings → Extensions → Add plugin**, URL:

```
https://werpenart.github.io/Fluidity/fluidity.js
```

Restart Lampa after adding it.

> If you use **Nova Skin Plus**, turn it off: it redraws the same online page, and the two together produce duplicates. While Nova is on, our online page stays off.

## What's inside

### Home
- Header: menu, title, notifications, avatar.
- "Trending today" slider with autoplay, pause, badges, and Watch and Bookmark buttons.
- Card rows with Movie/Series badges, quality, rating, genre and year.
- Continue watching: wide cards with a still, logo, progress, season and episode.
- The page background is a soft mesh gradient taken from the poster colours.

### Online
Our own page instead of Lampa's intermediate movie page. It runs on top of Lampac online and the UAFresh plugin: their sources and players, our look.

- **Poster or trailer.** The YouTube trailer starts on its own, muted and without the YouTube interface. It has its own pause, sound and timeline; the trailer language is set in the settings.
- **Ratings** from IMDb, Rotten Tomatoes (critics and audience), Kinopoisk, Metacritic, Trakt, Letterboxd and TMDB. Pick up to four.
- **Details:** full description, budget and box office, director or creators, cast with links to their pages.
- **Source, season, voice-over** as buttons and sheets with quality badges.
- **Episodes and variants** as a grid or a list: TMDB still, S•E, runtime, rating, date, description, watch progress, Watched mark. Reverse order is available.
- **Watch / Continue S1•E2** starts from the right episode.
- **Related Movies** from Trakt. More opens the full list: Trakt first, then TMDB recommendations and similar titles.

### Favorites
- Tabs Bookmarks, Like and Later with counters; in each, Movies and Series rows with an All button that opens the full list.
- Lampa's own lists and cards: long press opens Lampa's menu to add or remove a title.
- Cards everywhere show small icons when a title is bookmarked, liked or saved for later (not in Continue watching).

### Watch button and card tap
In the settings you choose what to open: Online, Torrents, UAFresh, or the button of any other plugin that adds one to the movie page. Tapping a movie card on the home screen, in search and in collections does the same, without Lampa's intermediate page. This can be switched off in the settings too.

### Everything else
| Screen | What changes |
|---|---|
| Bottom bar | Home, Search, Favourites, Settings, Back (except on Home) |
| Side menu | profile, Lampa and plugin items with new icons, active section |
| Menu editing | visibility, drag and drop, Reset/Done. Writes to the same keys as the standard editor (`menu_sort`, `menu_hide`) |
| Search | field with clear button, history as chips, source pills with counts, results in rows |
| Notifications | our own instead of CUB: movies and series released in good quality, and new episodes of what you watch |
| Selection sheets | one look everywhere: the selected item on a white plate, quality badges, checkboxes like in the menu editor |
| Lampa player | iOS safe areas, Picture in Picture in Safari (iOS does not allow it in a Home Screen app) |

## Settings

The **Fluidity** section in Lampa settings:

- **Menu name**, shown in the side menu header; the avatar letter is taken from it.
- **Home:** Watch button, card tap, quality on posters.
- **Online:** trailer, trailer language, which ratings to show.
- **For testing:** experimental switches, at the bottom of the list.

## Where the data comes from

| What | Source |
|---|---|
| Descriptions, episode stills, cast, trailers | TMDB (through the Lampa source) |
| Ratings, related titles | Trakt public API; only the Client ID is built in |
| Kinopoisk and IMDb, quality on posters | Alloha, public tokens built in |
| Quality when Alloha doesn't know it | JacRed, then the torrent parser from Lampa settings |
| Sources and files to watch | your online plugin: Lampac, its forks or UAFresh (see below) |

The plugin changes nothing on the server: it works the same for everyone in Lampa, whatever server they use.

## Supported online plugins

The online page is not a theme: it reads the data of a specific online plugin (episodes, seasons, voice-overs) and controls it. So it works with the plugins it knows:

| Plugin | Status |
|---|---|
| Lampac online (`online.js` of your server) | ✅ under any component name: servers can rename it in their settings |
| Forks built on the Lampac online code: Z01, MODSs and others | ✅ detected automatically by their code, MODSs episode markup is mapped |
| UAFresh | ✅ via a separate adapter: its sources and player, our look |
| Online plugins with their own markup | ❌ they open in their own look. Support needs a separate adapter: send a link to the plugin |

The Watch button and a card tap open the first plugin found. Without any of them, UAFresh opens if it is installed, and only then Lampa's movie page.

## Development

Sources are in `src/`:

- `src/main.js` — plugin logic;
- `src/style.css` — styles (px 1:1 with the 402×874 mockup);
- `src/icons/*.svg` — icons exported from Figma.

Build into a single `fluidity.js`:

```
python3 build.py
```
