**English** · [Українська](CHANGELOG.uk.md) · [Русский](CHANGELOG.ru.md)

# Version history

The highlights of each stage. The full list of changes is in the [commit history](https://github.com/werpenart/Fluidity/commits/main).

## 0.3 — UAFresh in our look · 29 November 2026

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

**0.3.52**
- An episode the source already has but TMDB doesn't yet (TMDB 15, source 16) shows the series backdrop instead of an empty grey frame, and a localized "Episode 16" instead of the source's "16 серия".
- A season where the source is only a few episodes ahead of TMDB is no longer mistaken for a straight-through episode set.

**0.3.50–0.3.51**
- New Home row "You checked out" right after Continue watching: titles you opened and tapped an episode of but haven't started watching. A title moves to Continue watching once you start it.

**0.3.48–0.3.49**
- Continue watching on Home shows only titles you actually started (Lampac adds a title to history as soon as an episode is tapped, even if playback never began).
- Online page: the Watch/Continue button shows a skeleton while the episode list loads instead of popping in; after switching source, season or voice-over the page stays where you tapped instead of jumping to the last watched episode of that season.

**0.3.46–0.3.47**
- The season field says "Episodes: N" (Ukrainian "Епізодів: N", Russian "Эпизодов: N"); the episode-set field in Russian says "Эпизоды".

**0.3.45**
- The new "Episodes 931–960" view is chosen by how the source returns episodes, not by their count: a set of episodes with straight-through numbering (no season, or one season whose numbers don't fit that TMDB season) gets the new view at any size; a real season keeps the "Episodes: 16 / Season 1" view. Ranges of 50 appear in both when there are more than 50 episodes.

**0.3.44**
- A voice-over with straight-through numbering (One Piece, AniDUB: episodes 931–960) no longer shows Lampac's dimmed "not yet released" episodes 31–61 that don't exist for it; the episode range and ranges are counted from real episodes only.
- While the episode list is loading (opening the page, switching the voice-over), the season/episodes field shows a skeleton instead of jumping from "Season 1" to the episode range.

**0.3.43**
- Ranges of 50 episodes also appear for series with seasons when a season has more than 50 episodes (Santa Barbara); the season view itself stays as before. Switching seasons opens the range with the episode to continue.

**0.3.40–0.3.42**
- Online page controls follow the new mockup: the source has its own full-width row; season (or episodes) and voice-over below; then Reversed and Grid/List at the edges.
- Series without season grouping and more than 50 episodes (anime like One Piece): instead of the season, the episode range of the chosen voice-over (for example 1–325), with no sheet, and ranges of 50 (1–50, 51–100…); only the chosen range is shown and loaded. With 50 or fewer, the view stays as before: episode count on top, season below.

**0.3.39**
- Switching to a voice-over that covers other episodes (One Piece: 2x2 covers 1–325, AniMedia 151–1162) now loads the missing TMDB seasons, so stills and descriptions appear for every episode.
- A placeholder episode name from the source ("151 серия", "Episode 151") is replaced with the episode title from TMDB (in English if TMDB has none in your language).

**0.3.37–0.3.38**
- Long anime numbered straight through (One Piece: 1100+ episodes in one list, while TMDB splits it into 20+ seasons): episodes after the first TMDB season now get their stills, descriptions, dates and ratings from the right TMDB season.
- Episode descriptions fall back to English when TMDB has none in the interface language (Ukrainian ones are often missing).
- For cards from a non-TMDB catalog, episode data is looked up by the card's TMDB id, as Lampac does.

**0.3.35–0.3.36**
- Continue watching on Home and the Continue notification now point to the same episode, by one rule: the episode watched most recently in Lampa; if it was watched up to the credits, the next one.

**0.3.34**
- The button shown when the next episode does not start on its own is now Next with a white icon, without the dark overlay, and Lampa's spinner is hidden while it waits.
- Continue watching: a movie watched for less than 1% (Lampa stores 0%) still shows a small progress bar.

**0.3.33**
- Watched now depends on the runtime: the credits allowance grows from 7 min (30-min episode, 77%) to 15 min (165 min and longer, about 92%). Merely opening an episode no longer marks it watched, and Continue no longer jumps to the next episode. Lampac's Mark as watched / Unmark menu items now set Lampa's progress to 100% / 0%.
- Continue watching on Home is built from Lampa's own list (history without watched and dropped), now with movies; a movie leaves the row once watched up to the credits.
- If the next episode does not start on its own (the browser requires a tap), a Watch button appears instead of an endless spinner.

**0.3.32**
- Playlist: an episode watched to the end is marked Watched even when Lampa stored only its viewed mark rather than 90%+ (the online page decision is used). The runtime badge no longer overlaps the progress bar, and the gap between episodes is 16 px.
- Lampa's Loading message (when an episode starts) is a glass pill in our style above the tab bar instead of a black block over it.

**0.3.31**
- Z01 opens in our online design: while Fluidity is on, Z01 uses its classic view (its new view draws episodes with its own markup). Z01's own setting stays untouched.

**0.3.29–0.3.30**
- The source name no longer disappears on narrow screens and with long labels: if it is squeezed, the source button takes the full width and Reversed and Grid/List move to the line below.

**0.3.28**
- A source name without a single letter or digit (zero-width spaces, icons) counts as missing, and the name is taken from the icon or the source key.
- Screen diagnostics show the source on the online page as the plugin sends it.

**0.3.27**
- The source button shows the name with plugins that format source titles their own way (for example, Z01): if there is no name in the text, it is taken from the icon or from the source key. Long names stay on one line with an ellipsis.

**0.3.26**
- The online page works with MODSs: its episodes use their own classes (`online_modss__*`), and the plugin maps them to Lampac ones.
- Source names no longer show HTML scraps (for example, «Collaps<span»).

**0.3.25**
- The online page finds Lampac online by its code, not by the component name: it works when a server renames the component in its settings, and with forks built on the same code.

**0.3.24**
- Playlist exactly to the mockup: sheet 320 px, 56 px header with a 20 px title and a 32 px close button, 50 px rows with 12 px gaps and 16 px side margins, title 14/16, date 12/14 at 48%.
- The episode playing now gets Watched from 90% too: its progress is taken from the video itself, not from the saved timecode that lags behind.

**0.3.23**
- While the slider is being built, its place shows a skeleton: a shimmering poster with the Watch button, bookmark and dots, in the same style as the online page.

**0.3.22**
- The player playlist follows the new mockup: a still with the runtime, rating and air date, title. A started episode has a thin progress bar on the still, a watched one (from 90%) is dimmed and shows Watched instead of the date. Rows never change height.

**0.3.21**
- Home opens at the very top: Lampa scrolled to the first row of cards and the slider ended up above the screen. For the first seconds, until you touch the screen, Home stays at the top.

**0.3.20**
- Home no longer jumps when the slider loads: space of the right size is reserved for it right away, and the finished slider takes that space.

**0.3.19**
- Without Lampac online (a different server), Watch and a card tap open UAFresh in our style when it is installed, instead of Lampa's movie page.

**0.3.18**
- The "Trending today" slider appears right away on launch: the last list is kept (up to a day) and the slider no longer waits for the home rows. A fresh list loads in the background and shows the next time you open Home.

**0.3.17**
- No more duplicates in full lists: TMDB repeats a title on neighbouring pages of the trends, and the repeat is now hidden.

**0.3.16**
- A long section title in the header (for example «Історія переглядів») first shrinks down to 18 px and gets an ellipsis only if it still does not fit.

**0.3.14–0.3.15**
- The full list under More (collections, Related) is a two-column grid with margins: cards no longer stick to the left edge and the next row no longer covers the titles.

**0.3.13**
- The screen diagnostics box no longer catches taps and no longer covers the settings switches, so it can be turned off again.

**0.3.12**
- If TMDB has no genre, the online page takes it from Trakt, translated into the interface language.

**0.3.11**
- On the online page the line under the title shows the genre instead of Movie/Series (as on Trakt). Everywhere else the Movie/Series label stays.

**0.3.9–0.3.10**
- Fixed the blue strip next to the video on a rotated screen. The page background module painted the page in the poster colour over everything; while the player is open it is now black.
- Logos with a backing or glow (for example *What We Do in the Shadows*) are no longer turned into a white blob and are shown in their own colours.
- The player's More menu: Lucide icons at 24 px, the same as in the menu and settings.
- Picture in Picture: iOS does not allow it in a Home Screen app (a WebKit limitation), so the button is hidden there. It works in Safari.

**0.3.8**
- On a rotated screen the last item in the sheets (for example the last episode in the playlist) no longer goes past the screen edge, and the list scrolls to the end.
- The plugin version is shown at the bottom of the Fluidity settings.
- Screen diagnostics refresh by themselves and work on top of the player: they show the width, the side safe areas and what lies at the screen edges.

**0.3.7**
- An episode counts as watched only from 90%. Before that it shows the eye, the percentage and a progress bar. Lampac marks an episode as viewed as soon as it starts, so its mark alone is no longer used.
- After leaving the player, often in a different orientation, the trailer sits right under the header again.
- The player playlist no longer highlights the current episode with a white plate. The playlist will be redesigned separately.
- The page background layers are hidden under the player, so the screen edge stays black.

**0.3.6**
- While a video plays, the margins around it on a rotated screen are black, not the page colour or the colour of the last sheet. This also fixes the Lampa bug where the colour stays after the ⋯ menu or the playlist.
- On a rotated screen the selection sheets look exactly like the settings panel: no rounding, 296 px wide, a border on the left.

**0.3.5**
- With the screen rotated, the closed selection sheet no longer hangs over the video. In landscape the sheet now opens as a panel on the right, as in Lampa.

**0.3.4**
- New plugin icon in the settings: the Fluidity drop.
- The repository is now `werpenart/Fluidity`, and the plugin file is `fluidity.js`. New URL: `https://werpenart.github.io/Fluidity/fluidity.js`.

**0.3.3**
- UAFresh: when a series has one season, episodes are now shown in full: S•E number, runtime, date and description.
- The "Серія 2 · " style prefix is removed from episode titles.
- In the UAFresh source sheet every item has a badge; if the quality is unknown it shows "—".

**0.3.2**
- The online page opens at the top and no longer scrolls to the last episode by itself.
- The trailer sits right under the header again.
- If a source has only seasons or only voice-overs, the button stretches to full width.
- The UAFresh source and voice-over sheets use our look, with quality badges.

**0.3.0–0.3.1**
- UAFresh opens in our style. Its page runs invisibly: sources, seasons, voice-overs and playback are its own, while the header, trailer, ratings, episode cards and Related are ours.

## 0.2 — a new Watch button and mockup fixes · 29 November 2026

**0.2.9**
- Tapping a movie card opens the same thing as Watch, without Lampa's intermediate page. Switchable in the settings.
- All selection sheets share one look, as in Online.
- In the source list the PidTor name is shown without stray markup.

**0.2.7–0.2.8**
- Watch takes its options from the movie page buttons: Online, Torrents, UAFresh and buttons of other plugins.
- The online page opens at the top.

**0.2.6**
- Settings are split into sections with dividers: Home, Online, For testing.
- The Alloha token and the OMDb and Kinopoisk keys are removed from the settings; the built-in ones are enough.
- The "+" is removed from the slider; tapping the bookmark shows a notification.

**0.2.5**
- The text column in the list stretches to full width.
- Long variant names are cut after two lines.
- After a source change the trailer continues from the same spot.

**0.2.3–0.2.4**
- Trailer without YouTube ads (youtube-nocookie player).
- For the first seconds the trailer plays under the poster at 0.25× speed: about 1.5 seconds are lost instead of five.
- The trailer timeline no longer jumps.

**0.1.99–0.2.2**
- Cards follow the new mockups: eye and percentage on the still; movies in a two-column grid, voice-over without technical brackets, release date and tagline.
- A divider under Details.

## 0.1.65–0.1.98 — the online page · 28 November 2026

- Our own online page on top of Lampac, works without Nova Plus.
- Poster or trailer; quality, source and voice-over badges; Continue S1•E2.
- Ratings from Trakt, Alloha and Kinopoisk, up to four to choose from.
- Details: budget and box office, director, cast.
- Episode grid and list with TMDB stills, progress and a Watched mark, reverse order.
- A skeleton while data loads; buttons keep working after a source change.
- Trailer without the YouTube interface: its own pause, sound and timeline; trailer language in the settings; the trailer pauses when the page is hidden.
- Related Movies from Trakt, the full list under More.

## 0.1.46–0.1.64 — Fluidity · 26–28 November 2026

- The plugin is named **Fluidity**.
- Our own notifications instead of CUB: movies and series in good quality, new episodes.
- "Trending today" slider from TMDB.
- Protection against accidental taps while scrolling.
- Lampa's selection window (long tap) styled as a sheet.
- Background: a mesh gradient from the poster palette with light grain.
- Cast rows with photo, name and roles.

## 0.1.26–0.1.45 — Continue watching and iOS · 24 November 2026

- Continue watching from the updated home mockup.
- Background and status bar colour match the open page.
- iOS safe areas for the player and Lampa windows.
- Experiments with a transparent iOS status bar (off by default).
- Screen diagnostics in the settings.

## 0.1.0–0.1.25 — first version · 23 November 2026

- Mobile home screen: header, slider, card rows.
- Bottom bar, side menu and menu editing.
- Settings, search and notifications in the new look.
- Quality badges on posters: Alloha, JacRed, Lampa parser.
- Continue watching with stills, logos and progress.
- Picture in Picture in the Lampa player on iPhone (Safari only; see 0.3.10).
