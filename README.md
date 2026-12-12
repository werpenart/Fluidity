**English** · [Українська](README.uk.md) · [Русский](README.ru.md)

![Fluidity — a mobile interface for Lampa](assets/cover.jpg)

# Fluidity

**A mobile interface for [Lampa](https://github.com/yumata/lampa).** The plugin redraws Lampa for phones: a new home screen with a slider, its own online page with a trailer, ratings and related titles, a bottom bar, a side menu, search, notifications and settings. Everything is built from Figma mockups, pixel for pixel on a 402×874 screen.

It turns on only on phones. On TVs and desktops Lampa stays as it was.

<!-- whats-new:start -->
## What's New

Current version: **0.4.10**

**0.3.61–0.4.10**
- Desktop view (test): rebuilt from the 2560 mockup and made fluid — every size is the mockup's, scaled to the window width (no separate layouts per resolution): header 80, slider 1600×560 with 1486×520 neighbours 48 apart, arrows 128 from the edges, dots, rows with 64 margins, Continue watching cards 440×248 (no captions, as in the mockup), posters 340×510, hover — a white 2px frame. The slider stays centred when the window is resized. Search starts below the header.
- Desktop view (test): the slider loops endlessly — neighbours on both sides, no empty space; the gap between slides is as in the mockup. Search: the header stays on top, Back and the other buttons work. Continue watching keeps the phone card proportions (badges and logos no longer oversized). Full-screen icon as in the mockup. Header icons are larger, texts a bit smaller.
- New, for testing: desktop view. Settings → Fluidity → «Desktop view (test)» (shown on a computer only; Lampa reloads). Header with a menu and Back on the left and search, notifications, settings, full screen and profile on the right; a wide slider with neighbouring slides, arrows and dots (TMDB frame + title logo); bigger cards with a hover outline, arrows to scroll rows; notifications as a pop-up under the bell; settings as a right panel; search as its own page; the online page is centred with episodes in a grid. Everything scales with the screen width. Phones are not affected.
- Poster quality badges: a screen recording that Alloha offers in 1080p (e.g. «Wildwood», TS) now shows CamRip, not FHD. A film gets FHD/4K only if a non-cam version exists. Saved badges are re-checked.
- Online page, quality badge: after a file is played once, its badge shows the file's real quality — from the stream's quality list or the actual frame size (1920×800 → FHD). Screen recordings (TS, CAM) are marked CamRip. A film's file no longer gets the source's top quality («Filmix - 2160p» → 4K) when its own is unknown: until it is played, no badge.
- Torrents in the online page (PidTor): each file now shows its own quality (FHD, 4K…) taken from its details line («1080p / 13.6 GB / SDR»), instead of the source's top quality — 4K on every file.
- Intro skipping (Kino API key): now also works for new series like «Nocturne». Kino API's request for a whole season only returns markers it already has stored; for the missing episodes Fluidity now asks episode by episode, which makes Kino API look them up.
- Home: «Continue watching» and «You checked out» no longer jump. Lampa's own Continue row (series only) used to show for a moment before Fluidity's (films and series) and was then swapped; and «You checked out» was drawn only after scrolling the slider and squeezed in under Continue. Both rows are now drawn right away, Lampa's duplicate is hidden from the start.
- Russian films and series with the interface or TMDB language set to something else (e.g. English): sources are searched by the original Russian title («Красота», not «Beauty») — Lampac sources are Russian-language sites and often can't find the translation. The page still shows the translated title.
- Source alternatives: an entry is opened automatically only if both its titles match exactly (e.g. «Красота» 2026). «Красота / The Beauty» — a different series with the same Russian title — is no longer opened by mistake.
- Local films and series (e.g. Russian): the cover uses TMDB's official frames with the title in the original language instead of a text-free frame with a logo. Foreign titles with an English or interface-language logo stay as before.
- Switching sources back and forth (e.g. Filmix → Aladin → Filmix) no longer loses the episodes: when you return to a source that offers a list of alternatives, the matching title is opened automatically again. The «Reverse» button is hidden while only the list of alternatives is shown.
- Online: when a source (e.g. Filmix for new Russian series like «Красота») can't match the title itself and offers a list, and exactly one entry has the same title and year, Fluidity opens it automatically. HTML codes in alternative titles (`&#246;`) are shown as letters.
- Logos and covers: if there's no logo in the interface language or English, the logo in the title's original language is used (e.g. Russian for a Russian series with a Ukrainian interface). No logo at all — the cover uses a frame with the title already drawn on it, in the interface or original language.
- When a source finds no exact match and offers alternatives, they're shown in Fluidity's style: a «No exact match. Did you mean» heading and full-width rows with poster, title, year and an arrow (they used to be squeezed into two columns with cut-off titles). The empty Watch button and the List/Grid toggle are hidden there.
- Episodes without a still are no longer empty or «broken image»: they show the same picture as the «Frame» cover.
- Home slider: not-yet-released titles get «Watch trailer • 2:36» too, like on the online page.
- Nova Plus: when it's enabled alongside Fluidity, it no longer takes over the online page (it used to hide Fluidity's header, e.g. on «nothing found»). Fluidity's online page is shown, Nova Plus's own block is hidden there.
- Trailer: if the video's owner forbids playing it outside YouTube (e.g. Van Helsing), the next trailer is taken; if none can be played, the regular cover is shown instead of a frozen player. Same for the «Watch trailer» button.
- «Trailer» cover: the video shows almost immediately (≈2 s instead of 5+), also on replay. Like Lampa's player, the YouTube player is made much larger than the block, so YouTube's title, mute badge and logo sit far outside it — no more hiding them under the poster in slow motion.
- «Watch trailer» is back in Lampa's player, but starts right away without sound — no extra Play tap on iPhone; a «Turn on sound» button over the player enables sound.
- Not released yet (e.g. Avengers: Doomsday): instead of Watch the online page shows «Watch trailer • 2:36» — the trailer opens in Lampa's player. The length is read from YouTube itself.
- Anime episode stills: with a Kino API key, each episode gets its own frame from AniList (Crunchyroll stills), matched via Kino API's MyAnimeList/AniList episode mapping — instead of TMDB stills that often don't match anime numbering.
- Kino API (optional personal key, Settings → Fluidity → Online): Kinopoisk rating straight from Kinopoisk (also for Russian titles Alloha doesn't know), Shikimori and MyAnimeList for anime; episode descriptions, titles and stills TMDB lacks (in Russian, including anime with continuous numbering); intro, recap and credits markers handed to Lampa's player, which skips them per its own setting.
- Search: a title typed in Russian is now found even when TMDB's language is Ukrainian (and vice versa). Fluidity also asks TMDB in the other language and mixes the results in; exact title matches go first. Example: «Начало» now shows Inception first.
- Clean-up: removed the «Transparent status bar (experiment)» and «Screen diagnostics» settings and the optional OMDb / Kinopoisk API key fields (ratings already come from Trakt and Alloha without keys). Fixed a small leak: the full cover's resize handler stayed attached after leaving the page. The code is now split into modules (`src/js/`) — easier to maintain, the plugin itself is the same single file.
- Online page opens noticeably faster: our own redraws of the list no longer count as «Lampac is still updating» (that extended the skeleton every time), the settle wait is shorter, and «Related» (≈20 Trakt/TMDB requests) loads only after the page is shown. «You checked out» adds the opened card only once Home is really off screen. Removed leftover test code (solid/transparent background tests).
- Full cover: the glass header no longer blinks when another online page is still open in the history (e.g. after coming from Search).
- «You checked out»: a movie you open is added to the Home row right away while Home is hidden, so it's already there when you come back (no jump). Genres come from the card itself — no more wrong «Комедия» from Lampa's placeholder data.
- Full cover: the page background is the average colour of the whole poster (its bottom edge is often nearly black). The Watch button skeleton is a blurred glass pill with a bright running highlight, clearly readable on any image.
- «You checked out» now also lists movies and series whose online page you opened (Lampa only remembers what you started playing). Full cover: the skeleton has the poster's shape and position, and the text-free poster starts loading when you tap Watch, so it appears without a visible swap.
- Full cover: the poster is part of the page again — it goes under the glass header and scrolls away with the page, without lag (the scroll area now starts at the header). Home on a phone is scrolled only by your finger: Lampa can no longer move it to the «active» row, which made «You checked out» twitch and the page jump after coming back.
- Full cover: the poster stays still while the page scrolls over it (no more lagging «jelly» movement). Pages no longer stretch past the top. Skeletons have a clearly visible running highlight. Rows on Home are moved only when they're out of place, so «You checked out» no longer twitches after coming back from a card.
- Online page: each rating shows up as soon as its source answers instead of waiting for the slowest one. Cards no longer reload all their artwork after the full-cover update (the cache is kept; only the text-free poster is fetched when needed). The Watch button skeleton now looks like the other skeletons and the button fades in. A partly watched movie shows «Continue» and the time you stopped at.
- Full cover: the header is glass over the poster (blur, border and shadow), as in the mockup.
- Coming back to Home: the page is held in place before it's drawn, so the rows under «Continue watching» no longer twitch.
- Full cover: the page background is now a solid colour taken from the bottom edge of the poster (with a 24% shade, as in the mockup), so the poster fades straight into it.
- Coming back to Home no longer scrolls the page by itself: it stays where you left it.
- «Continue watching» on Home no longer flickers: its cards were first drawn as posters and then redrawn as wide cards, and the frame was picked at random each time. Now each card is drawn once, keeps the same frame for the whole session, and images already shown appear without fading in again.
- Full cover: the poster now goes under the glass header, as in the mockup. Movies: the view switch sits on the left when there's no sort button next to it.
- Settings → Fluidity → Online: «Online page cover» picks the top of the online page — Cover (frame with logo), Full cover (a text-free poster across the whole width, fading into the page, new mockup) or Trailer. Replaces the «Trailer on online page» switch (its value carries over).
- Side menu: 12 px more space under the status bar (as in the mockup); the profiles row scrolls all the way to the panel edges instead of being cut off inside.
- Settings → Fluidity → For testing: «Test: profiles in the menu» shows 8 test profiles in the side menu, so the row can be checked without a profiles plugin.
- Profiles row: «Profiles» heading, «Add» button label, and horizontal scrolling when there are many profiles.
- Profiles row in the side menu is now drawn exactly as in the mockup: 48 px avatars, a green check in a cut-out on the active profile, and an «Add Profile» button.
- Home with the slider on no longer jumps on launch: the «Watching now» row the slider replaces is hidden the moment Lampa adds it (it used to flash and Lampa scrolled the page down to it), and «You checked out» goes straight under «Continue watching».
- Side menu: a place for other plugins' profiles (`#fluidity-profiles` and `Fluidity.profiles`), drawn as a row of avatars; the header avatar follows the active profile. How to plug in: see README.
- Home rows scroll freely again; at the end of a row the last card's right edge now lines up with the More button.
- Turning the slider off or on in settings takes effect on Home right away, with «Watching now», «Continue watching» and «You checked out» back in Lampa's order — no restart needed.
- With the slider on, «You checked out» now follows «Continue watching» right under the slider.
- Home: «Continue watching» and «You checked out» now sit where Lampa puts its own Continue row — after «Watching now» and «We recommend» — instead of jumping to the very top.
- Favorites: tapping Update spins the arrows while it works; with a CUB account it pulls bookmarks from the server (Lampa's own sync), otherwise it rereads the lists.
- The Update icon points clockwise and spins clockwise.
- Going Home from Search (or Settings) opened over Home no longer rebuilds Home: the overlay closes and Home fades back in.
- The Back button hides with the exact reverse of its slide-in (all parts of the animation share one timing), instead of vanishing.

**0.3.59–0.3.60**
- Smoother navigation: the white pill of the active tab slides to the tapped tab right away instead of jumping after the page loads; pages no longer cross-fade through an empty dark screen — the old one leaves at once and the new one fades in with a slight rise (off when the system asks for reduced motion).
- The Back button slides in from the left and smoothly narrows the tabs, and slides back out when you return Home, letting the tabs widen again.

**0.3.58**
- Home slider changes more often: a pool of up to 20 trending movies and 10 new series, and each launch shows a random 6 + 4 of them. The pool is cached, so the slider still appears instantly; the fresh pool from TMDB is used on the next launch.
- New setting "Slider on Home" in Fluidity → Home. Turning it off brings back Lampa's own "Now watching" row right away.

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

## For plugin authors: profiles in the menu

Fluidity has no profiles of its own. Instead it gives other plugins a place for them in the side menu header, so you don't have to replace CUB.

- The container `#fluidity-profiles` is always there. You can put your own markup in it; the name row is hidden while it isn't empty.
- Or describe your profiles, and Fluidity draws them as a row of avatars in its own style:

```js
function myProfiles() {
    Fluidity.profiles.register({
        id: 'my-profiles',
        list: function () {
            return [
                { id: 1, name: 'Anna', avatar: 'https://example.com/anna.png', active: true },
                { id: 2, name: 'Kids' }
            ];
        },
        select: function (profile) { /* switch to profile */ },
        add: function () { /* optional: the "+" button */ }
    });
}

if (window.Fluidity && Fluidity.profiles) myProfiles();
else Lampa.Listener.follow('fluidity', function (e) { if (e.type === 'ready') myProfiles(); });
```

`list()` is read every time the menu opens. Call `Fluidity.profiles.update()` when the list or the active profile changes: the avatar in the header follows the active profile. If your plugin may load before Fluidity, you can also queue the description in `window.fluidity_profiles` (an array). Fluidity only runs on phone-sized screens, so check that `window.Fluidity` exists.

## Development

Sources are in `src/`:

- `src/js/*.js` — plugin logic split into modules; `build.py` joins them in file-name order (`00-header.js` … `25-start.js`), so a new module only needs a number in the right place;
- `src/style.css` — styles (px 1:1 with the 402×874 mockup);
- `src/icons/*.svg` — icons exported from Figma.

Build into a single `fluidity.js`:

```
python3 build.py
```

How the code is organised, how to test and release, and why things are done the way they are (in Russian): [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).
