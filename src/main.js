/*!
 * Fluidity — мобильный интерфейс для Lampa по макетам из Figma (файл «lampac»).
 * https://github.com/werpenart/Fluidity
 */
(function () {
    'use strict';

    if (window.mobui_plugin_loaded) return;
    window.mobui_plugin_loaded = true;

    var VERSION = '0.3.85';
    var ICONS = /*@ICONS@*/{};
    var CSS = /*@CSS@*/'';

    /* ------------------------------------------------------------------ */
    /* Утилиты                                                             */
    /* ------------------------------------------------------------------ */

    var I18N = {
        ru: { oc: 'Обложка в онлайне', oc_descr: 'Что показывать наверху страницы онлайна', oc_cover: 'Кадр с логотипом', oc_full: 'Постер на всю ширину', oc_trailer: 'Трейлер', demo_prof: 'Тест: профили в меню', demo_prof_descr: 'Показывает 8 тестовых профилей в боковом меню, чтобы посмотреть ряд без плагина профилей', demo_prof_add: 'Тут плагин профилей откроет добавление профиля', profiles: 'Профили', profile_add: 'Добавить', hero: 'Слайдер на главной', hero_descr: 'Выключите, чтобы вернуть ряд Lampa «Сейчас смотрят»', all: 'Все', fav_empty_t: 'Ваше избранное', fav_empty_d: 'Добавляйте фильмы и сериалы в избранное, чтобы быстро находить их здесь.', fav_update: 'Обновить', fav_tab_empty: 'Здесь пока пусто', ep_n: 'Серия {n}', interested: 'Вы интересовались', o_eps: 'Эпизоды', next_ep: 'Далее', o_season: 'Сезон', tap: 'Тап по карточке', tap_descr: 'Фильмы и сериалы на главной, в поиске и подборках', tap_watch: 'Как «Смотреть»', tap_card: 'Страница фильма Lampa', s_home: 'Главная', s_online: 'Онлайн', s_tests: 'Для тестов', watch_act: 'Кнопка «Смотреть»', watch_act_descr: 'Что открывается по нажатию на главной', w_online: 'Онлайн', w_uafresh: 'UAFresh', w_torrents: 'Торренты', movie: 'Фильм', series: 'Сериал', watch: 'Смотреть', more: 'Ещё', edit_menu: 'Редактировать меню', reset: 'Сбросить', done: 'Готово', notifications: 'Уведомления', search_placeholder: 'Фильмы, сериалы, люди', profile: 'Профиль', profile_name: 'Имя в меню', profile_name_descr: 'Отображается в шапке бокового меню', translucent: 'Прозрачный статус-бар (эксперимент)', translucent_descr: 'В приложении с экрана «Домой» работает нестабильно. Применяется после перезапуска', diag: 'Диагностика экрана', diag_descr: 'Показывает размеры окна и цвета у краёв, обновляется сам', fill: 'Тест: сплошной фон', fill_descr: 'Заливает фон ярким цветом. Если затемнение сверху остаётся — его рисует iOS', clear: 'Тест: прозрачный фон страницы', clear_descr: 'Убирает цвет фона страницы, из которого iOS рисует затемнение сверху', quality: 'Качество на постерах', quality_descr: 'Alloha, затем торренты (JacRed)', alloha: 'Токен Alloha', alloha_descr: 'Необязательно: публичные токены уже встроены. Свой токен будет использоваться первым', feed_movie: 'Вышел в качестве', feed_series: 'Новый сериал в качестве', feed_episode: 'Новая серия', feed_episodes: 'Новые серии', feed_many: 'Новых уведомлений', feed_empty: 'Пока ничего нового', feed_continue: 'Продолжить', role_actor: 'Актёр', role_actress: 'Актриса', role_director: 'Режиссёр', role_producer: 'Продюсер', role_writer: 'Сценарист', less: 'Свернуть', o_reversed: 'Обратный', o_original: 'Прямой', o_seen: 'Просмотрено', o_budget: 'Бюджет', o_revenue: 'Сборы', o_cast: 'В ролях', o_related: 'Похожие фильмы', o_related_tv: 'Похожие сериалы', o_details: 'Подробнее', o_continue: 'Продолжить', fav_added: 'Добавлено в закладки', tl: 'Язык трейлера', tl_descr: 'На каком языке искать трейлер в онлайне. Если на нём нет — английский', tl_auto: 'Как в интерфейсе', rates: 'Рейтинги в онлайне', rates_descr: 'Какие показывать, не больше 4', rates_max: 'Не больше 4 рейтингов', rate_rtu: 'Rotten Tomatoes (зрители)', rate_kp: 'Кинопоиск', fav_removed: 'Удалено из закладок', o_left: 'осталось {n}', o_h: ' ч', o_director: 'Режиссёр', o_creator: 'Создатели', omdb: 'Ключ OMDb', omdb_descr: 'Необязательно: IMDb и Rotten Tomatoes уже берутся из Trakt. Запасной источник, бесплатный ключ: omdbapi.com', kpkey: 'Ключ Kinopoisk API', kpkey_descr: 'Необязательно: Кинопоиск уже берётся из Alloha. Запасной источник, бесплатный ключ: kinopoiskapiunofficial.tech', o_grid: 'Сетка', o_list: 'Список', o_voice: 'Озвучка', o_source: 'Источник', o_min: ' мин', o_episodes: 'Эпизодов: {n}', o_watched: 'Просмотрено {a} из {b} • осталось {c}', o_trailer: 'Трейлер в онлайне', o_trailer_descr: 'Вместо кадра с логотипом наверху страницы онлайна — трейлер с YouTube' },
        uk: { oc: 'Обкладинка в онлайні', oc_descr: 'Що показувати вгорі сторінки онлайну', oc_cover: 'Кадр з логотипом', oc_full: 'Постер на всю ширину', oc_trailer: 'Трейлер', demo_prof: 'Тест: профілі в меню', demo_prof_descr: 'Показує 8 тестових профілів у бічному меню, щоб подивитися ряд без плагіна профілів', demo_prof_add: 'Тут плагін профілів відкриє додавання профілю', profiles: 'Профілі', profile_add: 'Додати', hero: 'Слайдер на головній', hero_descr: 'Вимкніть, щоб повернути ряд Lampa «Зараз дивляться»', all: 'Усі', fav_empty_t: 'Ваше обране', fav_empty_d: 'Додавайте фільми й серіали в обране, щоб швидко знаходити їх тут.', fav_update: 'Оновити', fav_tab_empty: 'Тут поки порожньо', ep_n: 'Серія {n}', interested: 'Ви цікавились', o_eps: 'Епізоди', next_ep: 'Далі', o_season: 'Сезон', tap: 'Тап по картці', tap_descr: 'Фільми й серіали на головній, у пошуку та добірках', tap_watch: 'Як «Дивитися»', tap_card: 'Сторінка фільму Lampa', s_home: 'Головна', s_online: 'Онлайн', s_tests: 'Для тестів', watch_act: 'Кнопка «Дивитися»', watch_act_descr: 'Що відкривається після натискання на головній', w_online: 'Онлайн', w_uafresh: 'UAFresh', w_torrents: 'Торренти', movie: 'Фільм', series: 'Серіал', watch: 'Дивитися', more: 'Ще', edit_menu: 'Редагувати меню', reset: 'Скинути', done: 'Готово', notifications: 'Сповіщення', search_placeholder: 'Фільми, серіали, люди', profile: 'Профіль', profile_name: "Ім'я в меню", profile_name_descr: 'Відображається у шапці бічного меню', translucent: 'Прозорий статус-бар (експеримент)', translucent_descr: 'У застосунку з екрана «Додому» працює нестабільно. Діє після перезапуску', diag: 'Діагностика екрана', diag_descr: 'Показує розміри вікна та кольори біля країв, оновлюється сам', fill: 'Тест: суцільний фон', fill_descr: 'Заливає фон яскравим кольором. Якщо затемнення зверху лишається — його малює iOS', clear: 'Тест: прозорий фон сторінки', clear_descr: 'Прибирає колір фону сторінки, з якого iOS малює затемнення зверху', quality: 'Якість на постерах', quality_descr: 'Alloha, потім торренти (JacRed)', alloha: 'Токен Alloha', alloha_descr: 'Необовʼязково: публічні токени вже вбудовані. Власний токен використовуватиметься першим', feed_movie: 'Вийшов у якості', feed_series: 'Новий серіал у якості', feed_episode: 'Нова серія', feed_episodes: 'Нові серії', feed_many: 'Нових сповіщень', feed_empty: 'Поки нічого нового', feed_continue: 'Продовжити', role_actor: 'Актор', role_actress: 'Акторка', role_director: 'Режисер', role_producer: 'Продюсер', role_writer: 'Сценарист', less: 'Згорнути', o_reversed: 'Зворотний', o_original: 'Прямий', o_seen: 'Переглянуто', o_budget: 'Бюджет', o_revenue: 'Збори', o_cast: 'У ролях', o_related: 'Схожі фільми', o_related_tv: 'Схожі серіали', o_details: 'Детальніше', o_continue: 'Продовжити', fav_added: 'Додано до закладок', tl: 'Мова трейлера', tl_descr: 'Якою мовою шукати трейлер в онлайні. Якщо немає — англійською', tl_auto: 'Як в інтерфейсі', rates: 'Рейтинги в онлайні', rates_descr: 'Які показувати, не більше 4', rates_max: 'Не більше 4 рейтингів', rate_rtu: 'Rotten Tomatoes (глядачі)', rate_kp: 'Кінопошук', fav_removed: 'Видалено із закладок', o_left: 'лишилось {n}', o_h: ' год', o_director: 'Режисер', o_creator: 'Автори', omdb: 'Ключ OMDb', omdb_descr: 'Необовʼязково: IMDb і Rotten Tomatoes вже беруться з Trakt. Запасне джерело, безкоштовний ключ: omdbapi.com', kpkey: 'Ключ Kinopoisk API', kpkey_descr: 'Необовʼязково: Кінопошук вже береться з Alloha. Запасне джерело, безкоштовний ключ: kinopoiskapiunofficial.tech', o_grid: 'Сітка', o_list: 'Список', o_voice: 'Озвучення', o_source: 'Джерело', o_min: ' хв', o_episodes: 'Епізодів: {n}', o_watched: 'Переглянуто {a} з {b} • лишилось {c}', o_trailer: 'Трейлер в онлайні', o_trailer_descr: 'Замість кадру з логотипом угорі сторінки онлайну — трейлер з YouTube' },
        en: { oc: 'Online page cover', oc_descr: 'What to show at the top of the online page', oc_cover: 'Cover', oc_full: 'Full cover', oc_trailer: 'Trailer', demo_prof: 'Test: profiles in the menu', demo_prof_descr: 'Shows 8 test profiles in the side menu so you can see the row without a profiles plugin', demo_prof_add: 'A profiles plugin would open “add profile” here', profiles: 'Profiles', profile_add: 'Add', hero: 'Slider on Home', hero_descr: 'Turn off to bring back Lampa\'s Now watching row', all: 'All', fav_empty_t: 'Your favorites', fav_empty_d: 'Add movies and TV shows you like to favorites to quickly find them in this section.', fav_update: 'Update', fav_tab_empty: 'Nothing here yet', ep_n: 'Episode {n}', interested: 'You checked out', o_eps: 'Episodes', next_ep: 'Next', o_season: 'Season', tap: 'Card tap', tap_descr: 'Movies and series on Home, in Search and lists', tap_watch: 'Same as Watch', tap_card: 'Lampa movie page', s_home: 'Home', s_online: 'Online', s_tests: 'For testing', watch_act: 'Watch button', watch_act_descr: 'What opens when you tap Watch on the home screen', w_online: 'Online', w_uafresh: 'UAFresh', w_torrents: 'Torrents', movie: 'Movie', series: 'Series', watch: 'Watch', more: 'More', edit_menu: 'Edit Menu', reset: 'Reset', done: 'Done', notifications: 'Notifications', search_placeholder: 'Movies, series, people', profile: 'Profile', profile_name: 'Menu name', profile_name_descr: 'Shown at the top of the side menu', translucent: 'Transparent status bar (experimental)', translucent_descr: 'Unstable in the Home Screen app. Applies after restart', diag: 'Screen diagnostics', diag_descr: 'Shows window sizes and edge colours, refreshes by itself', fill: 'Test: solid background', fill_descr: 'Fills the background with a bright color. If the top shade stays, iOS draws it', clear: 'Test: transparent page background', clear_descr: 'Removes the page background color iOS uses for the top shade', quality: 'Quality on posters', quality_descr: 'Alloha, then torrents (JacRed)', alloha: 'Alloha token', alloha_descr: 'Optional: public tokens are built in. Your own token is tried first', feed_movie: 'Out in', feed_series: 'New series in', feed_episode: 'New episode', feed_episodes: 'New episodes', feed_many: 'New notifications', feed_empty: 'Nothing new yet', feed_continue: 'Continue', role_actor: 'Actor', role_actress: 'Actress', role_director: 'Director', role_producer: 'Producer', role_writer: 'Writer', less: 'Less', o_reversed: 'Reversed', o_original: 'Original', o_seen: 'Watched', o_budget: 'Budget', o_revenue: 'Box office', o_cast: 'Cast', o_related: 'Related Movies', o_related_tv: 'Related Shows', o_details: 'Details', o_continue: 'Continue', fav_added: 'Added to Favorites', tl: 'Trailer language', tl_descr: 'Which language to look for the trailer in. Falls back to English', tl_auto: 'Same as interface', rates: 'Ratings on the online page', rates_descr: 'Which to show, up to 4', rates_max: 'Up to 4 ratings', rate_rtu: 'Rotten Tomatoes (audience)', rate_kp: 'Kinopoisk', fav_removed: 'Removed from Favorites', o_left: '{n} left', o_h: 'h', o_director: 'Director', o_creator: 'Created by', omdb: 'OMDb key', omdb_descr: 'Optional: IMDb and Rotten Tomatoes already come from Trakt. Fallback source, free key: omdbapi.com', kpkey: 'Kinopoisk API key', kpkey_descr: 'Optional: Kinopoisk already comes from Alloha. Fallback source, free key: kinopoiskapiunofficial.tech', o_grid: 'Grid', o_list: 'List', o_voice: 'Voice-over', o_source: 'Source', o_min: 'm', o_episodes: 'Episodes: {n}', o_watched: 'Watched {a} of {b} • {c} left', o_trailer: 'Trailer on online page', o_trailer_descr: 'Shows a YouTube trailer instead of the backdrop with logo at the top of the online page' }
    };

    function lang() {
        var l = Lampa.Storage.get('language', 'ru');
        return I18N[l] ? l : (l === 'be' ? 'ru' : 'en');
    }

    function t(key) {
        return I18N[lang()][key] || I18N.en[key] || I18N.ru[key] || key;
    }

    function icon(name) {
        return ICONS[name] || '';
    }

    function esc(str) {
        return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    function translateObj(str) {
        if (str && typeof str === 'object') {
            var code = Lampa.Storage.get('language', 'ru');
            if (str[code]) return str[code];
            if (str.ru) return str.ru;
            for (var k in str) return str[k];
        }
        return str || '';
    }

    function tmdbImg(path, size) {
        if (!path) return '';
        if (/^https?:/.test(path)) return path;
        try {
            return Lampa.Api.sources.tmdb.img(path, size || 'w500');
        } catch (e) {
            return Lampa.TMDB.image('t/p/' + (size || 'w500') + path);
        }
    }

    // Прогресс серии по шкале Lampa. watchedEpisode, а не свой хеш: Lampa находит прогресс
    // и по привязке к карточке, если название с тех пор поменялось
    function epView(card, s, e) {
        try {
            var v = Lampa.Timeline.watchedEpisode(card, s, e, true);
            return v && (v.percent > 0 || v.time > 0) ? v : null;
        } catch (x) { return null; }
    }
    function epDone(v) {
        if (!v) return false;
        var pct = v.duration > 0 && v.time > 0 ? Math.max(v.percent || 0, v.time / v.duration * 100) : (v.percent || 0);
        return pct > 0 && pct >= doneAt(v.duration > 0 ? v.duration / 60 : 0);
    }

    // Где остановились: серия, которую смотрели последней (по времени просмотра в Lampa,
    // а если времени нет — самая поздняя по номеру). Одно правило для карточки
    // «Продолжить просмотр» и уведомлений. seasons — [{n, c}] из TMDB, если есть
    function stoppedAt(card, seasons) {
        if (!(card && (card.original_name || card.original_title))) return null;
        var list = seasons && seasons.length ? seasons : null;
        var maxS = list ? list[list.length - 1].n : Math.min(card.number_of_seasons || 15, 40);
        var best = null;
        for (var s = 1; s <= maxS; s++) {
            var cnt = 40;
            if (list) { cnt = 0; list.forEach(function (x) { if (x.n === s) cnt = x.c; }); }
            for (var e = 1; e <= cnt; e++) {
                var v = epView(card, s, e);
                if (!v) continue;
                var u = v.updated || 0;
                if (!best || u > best.u || (u === best.u && (s > best.s || (s === best.s && e > best.e)))) best = { s: s, e: e, v: v, u: u };
            }
        }
        return best;
    }

    // Что смотреть дальше: недосмотренная серия — она же, досмотренная до титров — следующая
    function resumeAt(card, seasons) {
        var b = stoppedAt(card, seasons);
        if (!b) return null;
        var pct = b.v.duration > 0 && b.v.time > 0 ? b.v.time / b.v.duration * 100 : (b.v.percent || 0);
        if (!epDone(b.v)) return { season: b.s, episode: b.e, percent: pct, done: false };
        var cnt = 0;
        (seasons || []).forEach(function (x) { if (x.n === b.s) cnt = x.c; });
        if (cnt && b.e >= cnt) {
            var nextS = 0;
            (seasons || []).forEach(function (x) { if (!nextS && x.n > b.s) nextS = x.n; });
            if (nextS) return { season: nextS, episode: 1, percent: 0, done: false, from: b };
            return { season: b.s, episode: b.e, percent: 100, done: true, from: b };
        }
        return { season: b.s, episode: b.e + 1, percent: 0, done: false, from: b };
    }

    function isSeries(card) {
        return !!(card && (card.original_name || card.first_air_date || card.number_of_seasons || card.media_type === 'tv'));
    }

    function isPerson(card) {
        return !!(card && (card.profile_path !== undefined || card.known_for_department) && !card.poster_path);
    }

    function cardYear(card) {
        var d = card.release_date || card.first_air_date || card.release_year || '';
        return (d + '').slice(0, 4);
    }

    function cardGenre(card) {
        try {
            if (card.genres && card.genres.length) return card.genres[0].name || '';
            if (card.genre_ids && card.genre_ids.length) {
                var names = Lampa.Api.sources.tmdb.getGenresNameFromIds(isSeries(card) ? 'tv' : 'movie', card.genre_ids);
                return names[0] || '';
            }
        } catch (e) { }
        return '';
    }

    // Жанры Trakt приходят английскими ключами без перевода — свой словарь на три языка
    var TRAKT_GENRES = {"action": {"ru": "Боевик", "uk": "Бойовик", "en": "Action"}, "adventure": {"ru": "Приключения", "uk": "Пригоди", "en": "Adventure"}, "animation": {"ru": "Мультфильм", "uk": "Мультфільм", "en": "Animation"}, "anime": {"ru": "Аниме", "uk": "Аніме", "en": "Anime"}, "biography": {"ru": "Биография", "uk": "Біографія", "en": "Biography"}, "children": {"ru": "Детский", "uk": "Дитячий", "en": "Children"}, "comedy": {"ru": "Комедия", "uk": "Комедія", "en": "Comedy"}, "crime": {"ru": "Криминал", "uk": "Кримінал", "en": "Crime"}, "documentary": {"ru": "Документальный", "uk": "Документальний", "en": "Documentary"}, "donghua": {"ru": "Дунхуа", "uk": "Дунхуа", "en": "Donghua"}, "drama": {"ru": "Драма", "uk": "Драма", "en": "Drama"}, "family": {"ru": "Семейный", "uk": "Сімейний", "en": "Family"}, "fantasy": {"ru": "Фэнтези", "uk": "Фентезі", "en": "Fantasy"}, "game-show": {"ru": "Игровое шоу", "uk": "Ігрове шоу", "en": "Game Show"}, "history": {"ru": "История", "uk": "Історія", "en": "History"}, "holiday": {"ru": "Праздничный", "uk": "Святковий", "en": "Holiday"}, "home-and-garden": {"ru": "Дом и сад", "uk": "Дім і сад", "en": "Home & Garden"}, "horror": {"ru": "Ужасы", "uk": "Жахи", "en": "Horror"}, "mini-series": {"ru": "Мини-сериал", "uk": "Мінісеріал", "en": "Mini-Series"}, "music": {"ru": "Музыка", "uk": "Музика", "en": "Music"}, "musical": {"ru": "Мюзикл", "uk": "Мюзикл", "en": "Musical"}, "mystery": {"ru": "Детектив", "uk": "Детектив", "en": "Mystery"}, "news": {"ru": "Новости", "uk": "Новини", "en": "News"}, "reality": {"ru": "Реалити-шоу", "uk": "Реаліті-шоу", "en": "Reality"}, "romance": {"ru": "Мелодрама", "uk": "Мелодрама", "en": "Romance"}, "science-fiction": {"ru": "Фантастика", "uk": "Фантастика", "en": "Science Fiction"}, "short": {"ru": "Короткометражный", "uk": "Короткометражний", "en": "Short"}, "soap": {"ru": "Мыльная опера", "uk": "Мильна опера", "en": "Soap"}, "special-interest": {"ru": "Познавательный", "uk": "Пізнавальний", "en": "Special Interest"}, "sporting-event": {"ru": "Спорт", "uk": "Спорт", "en": "Sporting Event"}, "superhero": {"ru": "Супергерои", "uk": "Супергерої", "en": "Superhero"}, "suspense": {"ru": "Саспенс", "uk": "Саспенс", "en": "Suspense"}, "talk-show": {"ru": "Ток-шоу", "uk": "Ток-шоу", "en": "Talk Show"}, "thriller": {"ru": "Триллер", "uk": "Трилер", "en": "Thriller"}, "war": {"ru": "Военный", "uk": "Воєнний", "en": "War"}, "western": {"ru": "Вестерн", "uk": "Вестерн", "en": "Western"}};
    var traktGenreCache = {};

    // Первый жанр из Trakt, если у TMDB жанра нет
    function traktGenre(card, cb) {
        var tv = isSeries(card), key = (tv ? 'tv' : 'movie') + card.id;
        if (traktGenreCache[key] !== undefined) return cb(traktGenreCache[key]);
        var hdr = { 'Content-Type': 'application/json', 'trakt-api-version': '2', 'trakt-api-key': Ratings.TRAKT };
        $.ajax({ url: 'https://api.trakt.tv/search/tmdb/' + card.id + '?type=' + (tv ? 'show' : 'movie') + '&extended=full', headers: hdr, dataType: 'json', timeout: 10000 })
            .done(function (res) {
                var item = res && res[0] && (res[0].show || res[0].movie);
                var slug = ((item && item.genres) || []).filter(function (g) { return g && g !== 'none'; })[0] || '';
                var lang = (Lampa.Storage.get('language', 'ru') || 'ru').split(/[-_]/)[0];
                var row = TRAKT_GENRES[slug];
                var name = row ? (row[lang] || row.en) : slug.replace(/-/g, ' ').replace(/^./, function (c) { return c.toUpperCase(); });
                traktGenreCache[key] = name;
                cb(name);
            })
            .fail(function () { cb(''); });
    }

    function hms(sec) {
        sec = Math.max(0, Math.round(sec || 0));
        var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
        return [h, m, s].map(function (n) { return (n < 10 ? '0' : '') + n; }).join(':');
    }

    function cardVote(card) {
        var v = parseFloat(card.vote_average || 0);
        return v > 0 ? (v >= 10 ? '10' : v.toFixed(1)) : '';
    }

    // Только понятные метки: 4K / FHD / HD / SD / CamRip (WEB-DL, BDRip и т.п. не показываем)
    function normQuality(q) {
        q = typeof q === 'string' ? q : '';
        if (!q) return '';
        if (/\b(cam|camrip|ts|telesync|tc|hdcam|hdts)\b/i.test(q)) return 'CamRip';
        if (/2160|4k|uhd/i.test(q)) return '4K';
        if (/1080|fhd|full\s*hd/i.test(q)) return 'FHD';
        if (/720|\bhd\b/i.test(q)) return 'HD';
        if (/480|576|\bsd\b/i.test(q)) return 'SD';
        return '';
    }

    function cardQuality(card) {
        return normQuality(card.release_quality || card.quality || '');
    }

    // Данные серий из TMDB (дата, рейтинг, длительность) по id сериала — их грузит страница онлайна,
    // плейлист плеера берёт отсюда
    var EPI = {};
    // Просмотрено ли серия — как решила страница онлайна (id сериала → «сезон:серия»)
    var SEEN = {};

    function badge(text, cls) {
        return '<div class="mobui-badge' + (cls ? ' ' + cls : '') + '">' + esc(text) + '</div>';
    }

    function pad2(n) { return (n < 10 ? '0' : '') + n; }

    // 63 → «01:03:00»: часы явно, чтобы час не читался как минута
    function fmtClock(mins) {
        return pad2(Math.floor(mins / 60)) + ':' + pad2(mins % 60) + ':00';
    }

    // 53 → «53 мин», 63 → «1 ч 3 мин»
    function fmtDur(mins) {
        var h = Math.floor(mins / 60), m = mins % 60;
        if (!h) return m + t('o_min');
        return h + t('o_h') + (m ? ' ' + m + t('o_min') : '');
    }

    // «2025-01-09» → «9 января 2025» / «January 9, 2025»
    function fmtDate(iso) {
        try {
            var lang = Lampa.Storage.get('language', 'ru');
            var loc = lang === 'uk' ? 'uk-UA' : lang === 'en' ? 'en-US' : 'ru-RU';
            return new Date(iso + 'T00:00:00').toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric' }).replace(/\s*г\.?$/, '');
        } catch (e) { return iso; }
    }

    // «Phantom ~ 2160p», «ZetflixDB - 1080p» → имя и бейдж качества
    // Что на самом деле прокручивается: в зависимости от версии Lampa и режима это .scroll или .scroll__content
    function scrollerOf(el) {
        var n = el && el.parentElement;
        while (n && n !== document.body) {
            var oy = getComputedStyle(n).overflowY;
            if ((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight + 1) return n;
            n = n.parentElement;
        }
        var c = el && el.closest && (el.closest('.scroll') || el.closest('.scroll__content'));
        return c || null;
    }

    function srcParse(title, key) {
        var raw = String(title || '');
        // Lampac пишет некоторые названия с тегами: «Pid<s>T</s>or»
        title = raw.replace(/<\/?(s|b|i|u|em|strong|small)\b[^>]*>/gi, '').replace(/<[^>]*(>|$)/g, ' ').replace(/\s+/g, ' ').trim();
        var m = title.match(/^(.*?)\s*[~\-–—|•]?\s*(\d{3,4})p?\s*$/i);
        var name = m ? m[1].replace(/\s*[~\-–—|•]\s*$/, '').trim() : title;
        var q = '';
        if (m) { var n = parseInt(m[2], 10); q = n >= 2160 ? '4K' : n >= 1080 ? 'FHD' : n >= 720 ? 'HD' : 'SD'; }
        // Форки (Z01 и др.) иногда кладут имя только в картинку-иконку или отдают одно качество —
        // берём имя из alt/title тегов, иначе из ключа источника
        // Имя без единой буквы или цифры (пробелы нулевой ширины, значки) — считаем, что имени нет
        if (!/[0-9A-Za-zА-Яа-яЁёІіЇїЄєҐґ]/.test(name)) name = '';
        if (!name) {
            var a = raw.match(/\b(?:alt|title)\s*=\s*["']([^"']+)["']/i);
            name = a ? a[1].trim() : '';
        }
        if (!name && key) name = String(key).replace(/^vip_/, '').replace(/[_-]+/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
        return { name: name, q: q };
    }

    // «Дубляж [Rus, WinMedia, 4K, SDR]» → «Дубляж (WinMedia)»: из скобок убираем язык и техданные
    // Когда считать досмотренным: запас на титры зависит от длительности
    // (30 мин — 7, 60 — 9, 90 — 10, 120 — 12, 150 — 14, от 165 — 15 мин).
    // Выходит 77% у получасовой серии, 85% у часовой, 90% у двухчасового фильма.
    // Длительность неизвестна — 90%
    var CREDITS = [[30, 7], [60, 9], [90, 10], [100, 11], [120, 12], [135, 13], [150, 14], [165, 15]];
    function doneAt(mins) {
        mins = +mins || 0;
        if (mins <= 0) return 90;
        var r;
        if (mins <= 30) r = mins * 7 / 30;
        else if (mins >= 165) r = 15;
        else for (var i = 1; i < CREDITS.length; i++) {
            var a = CREDITS[i - 1], b = CREDITS[i];
            if (mins <= b[0]) { r = a[1] + (b[1] - a[1]) * (mins - a[0]) / (b[0] - a[0]); break; }
        }
        return 100 * (mins - r) / mins;
    }

    // Название серии-заглушка: «151 серия», «Серия 151», «Episode 151», «Епізод 151»
    function genericEpTitle(t) {
        return /^\s*(?:\d+\s*(?:-?я\s*)?(?:серия|серія|эпизод|епізод|episode|ep\.?)|(?:серия|серія|эпизод|епізод|episode|ep\.?)\s*\d+)\s*$/i.test(String(t || ''));
    }

    // Просмотрено ли: Lampac ставит свою отметку «просмотрено» уже при запуске серии,
    // поэтому решаем только по шкале Lampa и длительности (doneAt).
    // Ручную отметку «Отметить» превращаем в 100% на шкале — см. MarkSeen
    function epState(el) {
        var line = el.find('.online-prestige__timeline .time-line').first();
        var bar = line.children('div').first();
        var pct = bar.length ? parseFloat(bar[0].style.width) || 0 : 0;
        var mins = 0;
        try {
            var v = line.attr('data-hash') ? Lampa.Timeline.view(line.attr('data-hash')) : null;
            if (v && v.duration > 0) mins = v.duration / 60;
        } catch (e) { }
        if (!mins) {
            var tm = String(el.find('.online-prestige__time').text() || '').trim().split(':').map(function (x) { return parseInt(x, 10) || 0; });
            if (tm.length >= 2) mins = tm[0] * 60 + tm[1];
        }
        return { pct: pct, seen: pct > 0 && pct >= doneAt(mins) };
    }

    function voiceName(title) {
        title = String(title || '').trim();
        var m = title.match(/^(.*?)\s*\[(.*)\]\s*$/);
        if (!m) return title;
        var tech = /^(rus?|ru|ukr?|ua|eng?|en|uk|org|orig|4k|uhd|fhd|hd|sd|sdr|hdr\d*\+?|dv|dolby\s*vision|hevc|avc|h\.?26[45]|x26[45]|\d{3,4}p?|web-?dl|webrip|bdrip|bluray|remux|\d+(\.\d+)?\s*(gb|mb))$/i;
        var rest = m[2].split(/\s*,\s*/).filter(function (x) { return x && !tech.test(x); });
        return (m[1] || title) + (rest.length ? ' (' + rest.join(', ') + ')' : '');
    }

    function rating(vote, big) {
        if (!vote) return '';
        return '<div class="mobui-rating' + (big ? ' mobui-rating--big' : '') + '">' + icon(big ? 'star-16' : 'star-12') + '<span>' + esc(vote) + '</span></div>';
    }

    function metaLine(parts) {
        parts = parts.filter(Boolean);
        return parts.map(function (p) { return '<span>' + esc(p) + '</span>'; }).join('<i class="mobui-sep"></i>');
    }

    function openCard(card, force) {
        Lampa.Activity.push({
            mobui_card: !!force,
            url: '',
            component: 'full',
            id: card.id,
            method: isSeries(card) ? 'tv' : 'movie',
            card: card,
            source: card.source || Lampa.Storage.field('source')
        });
    }

    // «Смотреть»: сразу онлайн-просмотр Lampac (как кнопка «Онлайн» на странице фильма),
    // если онлайн-плагина нет — открываем страницу фильма
    // Кнопки карточки фильма Lampa без самой карточки. Плагины (Lampac, UAFresh и др.) добавляют свои
    // кнопки по событию «full: complite» в разметку страницы фильма. Отдаём им невидимую заготовку
    // с теми же контейнерами — они вставляют туда кнопки с рабочими обработчиками, и мы нажимаем нужную.
    // Список вариантов для настроек запоминаем с настоящих карточек, которые открывает человек
    var CardActions = {
        KEY: 'mobui_watch_opts',
        values: null,
        keyOf: function (b) {
            var cls = b.attr('class') || '';
            var label = $.trim(b.find('span').first().text() || b.text());
            if (/lampac--button/.test(cls)) return 'online';
            if (/view--torrent/.test(cls)) return 'torrents';
            if (/view--trailer/.test(cls)) return 'trailers';
            if (/uakino|ua\s*-?\s*fresh/i.test(cls + ' ' + label)) return 'uafresh';
            return label ? 'btn:' + label.toLowerCase() : '';
        },
        buttons: function (root) {
            var self = this, out = [], seen = {};
            root.find('.full-start__button').not('.cbx-btn').each(function () {
                var b = $(this);
                var k = self.keyOf(b);
                if (!k || seen[k] || /button--(play|reaction|book|options|subscribe)/.test(b.attr('class') || '')) return;
                seen[k] = 1;
                out.push({ key: k, label: $.trim(b.find('span').first().text() || b.text()), el: b });
            });
            return out;
        },
        // запомнить варианты с открытой карточки (для списка в настройках)
        remember: function (root) {
            var list = this.buttons(root);
            if (!list.length) return;
            var saved = Lampa.Storage.get(this.KEY, '{}') || {};
            if (typeof saved === 'string') { try { saved = JSON.parse(saved); } catch (e) { saved = {}; } }
            var changed = false;
            list.forEach(function (b) { if (b.label && saved[b.key] !== b.label) { saved[b.key] = b.label; changed = true; } });
            if (changed) Lampa.Storage.set(this.KEY, saved);
            this.fill();
        },
        // варианты для настройки «Кнопка Смотреть»: объект общий с настройкой, дополняем на месте
        fill: function () {
            if (!this.values) return;
            var saved = Lampa.Storage.get(this.KEY, '{}') || {};
            if (typeof saved === 'string') { try { saved = JSON.parse(saved); } catch (e) { saved = {}; } }
            for (var k in saved) if (!this.values[k] && k !== 'trailers') this.values[k] = saved[k];
        },
        collect: function (card) {
            var root = $('<div class="mobui-ghost-card" style="display:none">' +
                '<div class="full-start-new__buttons full-start__buttons"></div>' +
                '<div class="buttons--container"><div class="full-start__button selector view--torrent"><span>' + esc(Lampa.Lang.translate('title_torrents')) + '</span></div></div>' +
            '</div>');
            var ctrl = Lampa.Controller.enabled && Lampa.Controller.enabled();
            try {
                Lampa.Listener.send('full', {
                    type: 'complite',
                    mobui_ghost: true,
                    data: { movie: card },
                    object: { card: card, method: isSeries(card) ? 'tv' : 'movie', activity: { render: function () { return root; } } }
                });
            } catch (e) { }
            // плагины не должны перехватывать управление пустой заготовкой
            try { if (ctrl && Lampa.Controller.enabled().name !== ctrl.name) Lampa.Controller.toggle(ctrl.name); } catch (e) { }
            return this.buttons(root);
        },
        run: function (card, key) {
            var list = this.collect(card);
            var hit = null;
            list.forEach(function (b) { if (!hit && b.key === key) hit = b; });
            if (!hit) return false;
            if (key === 'torrents') {
                Lampa.Activity.push({
                    url: '',
                    title: Lampa.Lang.translate('title_torrents'),
                    component: 'torrents',
                    search: card.original_title || card.title,
                    search_one: card.title,
                    search_two: card.original_title,
                    movie: card,
                    page: 1
                });
                return true;
            }
            hit.el.trigger('hover:enter');
            return true;
        },
        init: function () {
            var self = this;
            Lampa.Listener.follow('full', function (e) {
                if (e.type !== 'complite' || e.mobui_ghost) return;
                // кнопки плагинов появляются в тот же момент или чуть позже
                setTimeout(function () { try { self.remember($(e.object.activity.render())); } catch (x) { } }, 600);
            });
        }
    };

    // Тап по карточке фильма/сериала: вместо промежуточной страницы Lampa — то же, что «Смотреть».
    // Перехватываем открытие страницы фильма (component: 'full') в одном месте — так работает для
    // карточек на главной, в поиске, в «Похожих», в списках Lampa и у других плагинов
    var TapWatch = {
        on: function () { return Lampa.Storage.get('mobui_tap', 'watch') !== 'card'; },
        init: function () {
            var self = this;
            var push = Lampa.Activity.push;
            Lampa.Activity.push = function (obj) {
                try {
                    if (obj && obj.component === 'full' && !obj.mobui_card && self.on()) {
                        var card = obj.card;
                        if (card && card.id && (card.title || card.name || card.original_title || card.original_name)) {
                            if (!card.source && obj.source) card.source = obj.source;
                            watchOnline(card);
                            return;
                        }
                    }
                } catch (e) { }
                return push.apply(this, arguments);
            };
        }
    };

    // Онлайн Lampac: имя компонента сервер может поменять в настройках, поэтому ищем не по имени,
    // а по самому коду — видео-плагин, у компонента которого есть changeBalanser (онлайн Lampac и
    // форки на его коде). Первым — 'lampac', если он есть
    var onlineCache = { n: -1, list: [] };
    function onlineComponents() {
        var plugins = [];
        try { plugins = (Lampa.Manifest && Lampa.Manifest.plugins) || []; } catch (e) { }
        if (onlineCache.n === plugins.length) return onlineCache.list;
        var list = [];
        var check = function (name) {
            if (!name || list.indexOf(name) >= 0 || name === 'uakino_online') return;
            try {
                var c = Lampa.Component.get(name);
                if (c && /changeBalanser/.test(String(c))) list.push(name);
            } catch (e) { }
        };
        check('lampac');
        plugins.forEach(function (p) { if (p && p.type === 'video') check(p.component); });
        onlineCache = { n: plugins.length, list: list };
        return list;
    }
    // MODSs и подобные форки рисуют серии классами online_modss__* / online-modss-watched вместо
    // online-prestige__* — дописываем элементам классы Lampac, свои у них остаются
    function aliasPrestige(root) {
        $(root).find('[class*="online_modss"], [class*="online-modss"]').each(function () {
            if (this.mobuiAlias) return;
            this.mobuiAlias = true;
            var add = [];
            String(this.className || '').split(/\s+/).forEach(function (c) {
                var m = c.match(/^online[_-]modss(__[\w-]+|--[\w-]+)$/);
                if (m) add.push('online-prestige' + m[1]);
                m = c.match(/^online-modss-watched(__[\w-]+)?$/);
                if (m) add.push('online-prestige-watched' + (m[1] || ''));
            });
            if (add.length) this.classList.add.apply(this.classList, add);
        });
    }

    function isOnlineComponent(name) { return !!name && onlineComponents().indexOf(name) >= 0; }

    function watchOnline(card) {
        var act = Lampa.Storage.get('mobui_watch', 'online');
        var m = $.extend({}, card);
        if (!m.title) m.title = m.name || m.original_name || '';
        if (!m.original_title) m.original_title = m.original_name || m.title;
        if (act && act !== 'online' && CardActions.run(m, act)) return;
        var onlineName = onlineComponents()[0] || '';
        var hasOnline = !!onlineName;

        // Онлайна Lampac нет (другой сервер) — открываем UAFresh в нашем виде, если он подключён,
        // и только потом страницу фильма Lampa
        if (!hasOnline) {
            if (act !== 'uafresh' && CardActions.run(m, 'uafresh')) return;
            return openCard(card, true);
        }

        // «Вы интересовались» — с чистой карточки, до того как Lampa допишет в неё заглушки
        try { Continue.open(card); } catch (e) { }

        // «Постер на всю ширину»: постер без текста начинаем грузить ещё до открытия страницы
        if (coverMode() === 'full') {
            try { Art.poster(card, function (p) { var src = p || card.poster_path; if (src) (new Image()).src = tmdbImg(src, 'w780'); }); } catch (e) { }
        }

        var movie = $.extend({}, card);
        if (!movie.title) movie.title = movie.name || movie.original_name || '';
        if (!movie.original_title) movie.original_title = movie.original_name || movie.title;

        var id = Lampa.Utils.hash(isSeries(movie) ? (movie.original_name || movie.original_title) : movie.original_title);
        var all = Lampa.Storage.get('clarification_search', '{}') || {};

        Lampa.Activity.push({
            url: '',
            title: Lampa.Lang.translate('title_online'),
            component: onlineName,
            search: all[id] ? all[id] : movie.title,
            search_one: movie.title,
            search_two: movie.original_title,
            movie: movie,
            page: 1,
            clarification: all[id] ? true : false
        });
    }

    // Обычный обработчик браузера, а не jQuery: Lampa удаляет старые страницы через jQuery
    // и заодно снимает все jQuery-обработчики — кнопки шапки онлайна после смены источника
    // переставали нажиматься
    function onTap(el, fn) {
        $(el).each(function () {
            var node = this;
            node.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                fn.call(node, e);
            });
        });
    }

    /* ------------------------------------------------------------------ */
    /* Фон                                                                 */
    /* ------------------------------------------------------------------ */

    // Размытый фон рисуем через маленький canvas, а не CSS blur: в iOS размытие
    // обрезается по краю окна и края уходят в тень — сверху это выглядело как
    // тёмный градиент под статус-баром. Уменьшенная картинка, растянутая обратно,
    // даёт то же размытие, но цвет доходит до самого края
    var Bg = {
        el: null,
        src: '',
        image: null,
        init: function () {
            var self = this;
            // Два слоя: новый меш рисуется в скрытом и плавно проявляется поверх старого
            this.el = $('<div class="mobui-bg"><canvas class="mobui-bg__img"></canvas><canvas class="mobui-bg__img"></canvas><div class="mobui-bg__overlay"></div></div>');
            $('body').prepend(this.el);

            // Лёгкое зерно поверх, как «Noise» в генераторе меш-градиентов: убирает полосы
            try {
                var nz = document.createElement('canvas');
                nz.width = nz.height = 96;
                var nc = nz.getContext('2d'), nd = nc.createImageData(96, 96);
                for (var q = 0; q < nd.data.length; q += 4) {
                    var vq = 96 + Math.random() * 64;
                    nd.data[q] = nd.data[q + 1] = nd.data[q + 2] = vq;
                    nd.data[q + 3] = 6;
                }
                nc.putImageData(nd, 0, 0);
                // Зерно в один физический пиксель экрана, а не крупными точками
                var dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1));
                this.el.find('.mobui-bg__overlay').css({
                    'background-image': 'url(' + nz.toDataURL() + ')',
                    'background-size': Math.round(96 / dpr) + 'px'
                });
            } catch (e) { }

            // Фон принадлежит открытой странице: на главной — текущий слайд,
            // на странице фильма/сериала — его собственный постер
            Lampa.Listener.follow('activity', function (e) {
                if (e.type !== 'start') return;
                if (e.component === 'main') self.fromHero();
                else if (e.component === 'full') self.fromCard(e.object && e.object.card);
                else if (isOnlineComponent(e.component) || e.component === 'uakino_online') {
                    var ost = e.object && e.object.mobuiOnline;
                    if (ost && ost.solidBg) self.solid(ost.solidBg);
                    else if (coverMode() !== 'full') self.fromCard(e.object && e.object.movie, true);
                }
            });

            Lampa.Listener.follow('full', function (e) {
                if (e.type !== 'complite' || !e.data || !e.data.movie) return;
                var act = Lampa.Activity.active();
                if (act && act.component === 'full') self.fromCard(e.data.movie);
            });

            var timer;
            window.addEventListener('resize', function () {
                clearTimeout(timer);
                timer = setTimeout(function () { self.draw(); }, 200);
            });
        },
        fromHero: function () {
            var src = $('.mobui-hero').filter(function () { return $(this).data('bg'); }).last().data('bg');
            if (src) this.set(src);
        },

        fromCard: function (card, wide) {
            if (!card) return;
            var path = wide ? (card.backdrop_path || card.poster_path) : (card.poster_path || card.backdrop_path);
            if (path) this.set(tmdbImg(path, 'w500'));
        },

        // Сплошной фон усреднённого цвета картинки — для «Постера на всю ширину»: постер
        // растворяется ровно в этот цвет (как в макете: заливка + затемнение 24%)
        solid: function (src) {
            if (!src || this.src === 'solid:' + src) return;
            this.src = 'solid:' + src;
            var self = this;
            var img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = function () {
                if (self.src !== 'solid:' + src) return;
                var rgb = null;
                try {
                    var cv = document.createElement('canvas');
                    cv.width = 24; cv.height = 36;
                    var cx = cv.getContext('2d');
                    cx.drawImage(img, 0, 0, 24, 36);
                    // усреднённый цвет всего постера (низ часто почти чёрный)
                    var d = cx.getImageData(0, 0, 24, 36).data, r = 0, g = 0, b = 0, n = 0;
                    for (var i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
                    rgb = [Math.round(r / n), Math.round(g / n), Math.round(b / n)];
                } catch (e) { }
                if (!rgb) rgb = [20, 20, 20];
                self.el.addClass('mobui-bg--solid').css('background-color', 'rgb(' + rgb.join(',') + ')');
                // статус-бар — тот же цвет с затемнением 24%
                self.color = 'rgb(' + rgb.map(function (v) { return Math.round(v * 0.76); }).join(',') + ')';
                self.paint();
            };
            img.src = src;
        },

        set: function (src) {
            if (!src || src === this.src) return;
            this.src = src;
            if (this.el) this.el.removeClass('mobui-bg--solid');
            var self = this;
            var load = function (cors) {
                var img = new Image();
                if (cors) img.crossOrigin = 'anonymous';
                img.onload = function () {
                    if (self.src !== src) return;
                    self.image = img;
                    self.draw();
                };
                // Сервер картинок без CORS — грузим как обычно, только без подбора цвета
                img.onerror = function () { if (cors && self.src === src) load(false); };
                img.src = src;
            };
            load(true);
        },
        // Фон как в макете: первый экран — меш-градиент из трёх цветов картинки,
        // ниже — один цвет по картинке. Поверх — тёмный слой 64%.
        // Меш едет вверх вместе с прокруткой страницы
        draw: function () {
            var img = this.image;
            if (!img || !this.el) return;

            var layers = this.el.find('.mobui-bg__img');
            var canvas = layers.filter(':not(.ready)')[0] || layers[0];
            var old = layers.not(canvas);
            var w = window.innerWidth;
            var h = window.innerHeight;
            var pal = this.palette(img);

            canvas.width = Math.round(w / 2);
            canvas.height = Math.round(h / 2);
            var c = canvas.getContext('2d');
            var W = canvas.width, H = canvas.height;

            if (pal) {
                this.mesh(c, W, H, pal);
                this.el.css('background-color', 'rgb(' + pal.base.join(',') + ')');
            }
            else {
                // Картинку не дали прочитать (нет CORS) — размытая картинка, как раньше
                var iw = img.naturalWidth, ih = img.naturalHeight;
                if (!iw || !ih) return;
                var small = document.createElement('canvas');
                small.width = Math.max(4, Math.round(w / 32));
                small.height = Math.max(4, Math.round(h / 32));
                var scale = Math.max(w / iw, h / ih);
                var sw = w / scale, sh = h / scale;
                try {
                    small.getContext('2d').drawImage(img, (iw - sw) / 2, 0, sw, sh, 0, 0, small.width, small.height);
                    c.imageSmoothingEnabled = true;
                    c.drawImage(small, 0, 0, W, H);
                } catch (e) { }
            }

            old.removeClass('ready');
            $(canvas).addClass('ready');
            this.scrollFollow();

            this.tint(pal ? pal.top : null);
        },

        mix: function (a, b, k) {
            return [0, 1, 2].map(function (i) { return Math.round(a[i] * k + b[i] * (1 - k)); });
        },

        // Палитра как у генераторов меш-градиентов: k-средних по уменьшенной обложке.
        // Самый большой кластер (то, чего в обложке больше всего) — сверху, два других
        // заметных цвета — внизу слева (светлее) и справа. Основа ниже первого экрана —
        // главный цвет, сильно затемнённый
        palette: function (img) {
            try {
                var cw = 32, ch = 48;
                var cv = document.createElement('canvas');
                cv.width = cw; cv.height = ch;
                var cx = cv.getContext('2d');
                cx.drawImage(img, 0, 0, cw, ch);
                var d = cx.getImageData(0, 0, cw, ch).data;

                var px = [];
                for (var i = 0; i < d.length; i += 4) px.push([d[i], d[i + 1], d[i + 2]]);

                var dist = function (a, b) { var r = a[0] - b[0], g = a[1] - b[1], bl = a[2] - b[2]; return r * r * 0.3 + g * g * 0.59 + bl * bl * 0.11 + (r * r + g * g + bl * bl) * 0.3; };
                var sat = function (c) { var mx = Math.max(c[0], c[1], c[2]), mn = Math.min(c[0], c[1], c[2]); return mx ? (mx - mn) / mx : 0; };
                var lum = function (c) { return c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11; };

                // Центры: самые далёкие друг от друга пиксели (детерминированно)
                var K = 6, cent = [px[Math.floor(px.length / 2)].slice()];
                while (cent.length < K) {
                    var far = null, fd = -1;
                    for (var p = 0; p < px.length; p += 3) {
                        var md = Infinity;
                        for (var k = 0; k < cent.length; k++) md = Math.min(md, dist(px[p], cent[k]));
                        if (md > fd) { fd = md; far = px[p]; }
                    }
                    cent.push(far.slice());
                }

                var count = [];
                for (var it = 0; it < 8; it++) {
                    var sum = cent.map(function () { return [0, 0, 0]; });
                    count = cent.map(function () { return 0; });
                    px.forEach(function (c) {
                        var bi = 0, bd = Infinity;
                        for (var k = 0; k < cent.length; k++) { var dd = dist(c, cent[k]); if (dd < bd) { bd = dd; bi = k; } }
                        sum[bi][0] += c[0]; sum[bi][1] += c[1]; sum[bi][2] += c[2]; count[bi]++;
                    });
                    cent = cent.map(function (c, k) { return count[k] ? sum[k].map(function (v) { return v / count[k]; }) : c; });
                }

                var cl = cent.map(function (c, k) { return { c: c.map(Math.round), n: count[k] }; })
                    .filter(function (x) { return x.n > 0; });

                // Почти чёрное и почти белое без цвета — не в приоритете
                cl.forEach(function (x) {
                    var l = lum(x.c), sv = sat(x.c);
                    x.w = x.n * (0.4 + sv) * ((l < 28 || (l > 225 && sv < 0.15)) ? 0.25 : 1);
                });
                cl.sort(function (a, b) { return b.w - a.w; });

                var top = cl[0].c;
                var rest = [];
                for (var j = 1; j < cl.length && rest.length < 2; j++) {
                    if (dist(cl[j].c, top) > 1500 && rest.every(function (r) { return dist(r, cl[j].c) > 1500; })) rest.push(cl[j].c);
                }
                while (rest.length < 2) rest.push(cl[Math.min(rest.length + 1, cl.length - 1)].c);
                rest.sort(function (a, b) { return lum(b) - lum(a); });

                // Как в генераторах — чуть сочнее исходника: больше насыщенности и яркости
                var vivid = function (c) {
                    var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255;
                    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), v = mx, sv = mx ? (mx - mn) / mx : 0;
                    var h = 0, dd = mx - mn;
                    if (dd) h = mx === r ? ((g - b) / dd) % 6 : mx === g ? (b - r) / dd + 2 : (r - g) / dd + 4;
                    h = (h * 60 + 360) % 360;
                    sv = Math.min(1, sv * 1.35 + 0.05);
                    v = Math.min(1, Math.max(v * 1.15, 0.42));
                    var C = v * sv, X = C * (1 - Math.abs((h / 60) % 2 - 1)), m = v - C, q;
                    q = h < 60 ? [C, X, 0] : h < 120 ? [X, C, 0] : h < 180 ? [0, C, X] : h < 240 ? [0, X, C] : h < 300 ? [X, 0, C] : [C, 0, X];
                    return q.map(function (t) { return Math.round((t + m) * 255); });
                };

                return {
                    top: vivid(top),
                    left: vivid(rest[0]),
                    right: vivid(rest[1]),
                    base: top.map(function (v) { return Math.round(v * 0.32); })
                };
            } catch (e) { return null; }
        },

        // Мягкий меш: цвет в каждой точке — смесь трёх цветов с весами по расстоянию
        // (как «Soft Bézier»). Считаем на маленькой сетке и растягиваем со сглаживанием
        mesh: function (c, W, H, pal) {
            var gw = 24, gh = Math.max(24, Math.round(24 * H / W));
            var grid = document.createElement('canvas');
            grid.width = gw; grid.height = gh;
            var gx = grid.getContext('2d');
            var img = gx.createImageData(gw, gh);
            var asp = H / W;

            // Два ярких цвета — в верхних углах, главный цвет обложки — ниже, и он же
            // плавно темнеет в основу: шва между первым экраном и заливкой нет
            var pts = [
                { x: -0.1, y: 0.02 * asp, c: pal.left, k: 1 },
                { x: 1.1, y: -0.02 * asp, c: pal.right, k: 1 },
                { x: 0.5, y: 0.85 * asp, c: pal.top, k: 1.8 }
            ];

            for (var y = 0; y < gh; y++) {
                for (var x = 0; x < gw; x++) {
                    var u = x / (gw - 1), v = y / (gh - 1) * asp;
                    var r = 0, g = 0, b = 0, ws = 0;
                    for (var i = 0; i < 3; i++) {
                        var dx = u - pts[i].x, dy = v - pts[i].y;
                        var w = pts[i].k / Math.pow(dx * dx + dy * dy + 0.02, 1.25);
                        r += pts[i].c[0] * w; g += pts[i].c[1] * w; b += pts[i].c[2] * w; ws += w;
                    }
                    var o = (y * gw + x) * 4;
                    img.data[o] = r / ws; img.data[o + 1] = g / ws; img.data[o + 2] = b / ws; img.data[o + 3] = 255;
                }
            }
            gx.putImageData(img, 0, 0);

            c.imageSmoothingEnabled = true;
            try { c.imageSmoothingQuality = 'high'; } catch (e) { }
            c.drawImage(grid, 0, 0, W, H);

            // Низ первого экрана плавно уходит в основу, ниже — ровная заливка
            var base = 'rgba(' + pal.base.join(',') + ',';
            var fade = c.createLinearGradient(0, H * 0.45, 0, H);
            fade.addColorStop(0, base + '0)');
            fade.addColorStop(1, base + '1)');
            c.fillStyle = fade;
            c.fillRect(0, 0, W, H);
        },

        // Меш занимает первый экран и уезжает вместе со страницей
        scrollFollow: function () {
            var self = this;
            if (this.following) return;
            this.following = true;

            var canvas = this.el.find('.mobui-bg__img');
            var raf = 0;
            var update = function () {
                raf = 0;
                var act = Lampa.Activity.active();
                var top = 0;
                try {
                    var box = act && act.activity && $(act.activity.render()).find('.scroll--over, .scroll').first()[0];
                    if (box) top = box.scrollTop || 0;
                    if (!top && box) {
                        var content = box.querySelector('.scroll__content, .scroll__body');
                        var m = content && /translate3?d?\(\s*[-\d.]+px\s*,\s*(-?[\d.]+)px/.exec(content.style.transform || '');
                        if (m) top = -parseFloat(m[1]);
                    }
                } catch (e) { }
                canvas.css('transform', 'translate3d(0,' + (-Math.max(0, top)) + 'px,0)');
            };

            document.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(update); }, { capture: true, passive: true });
            Lampa.Listener.follow('activity', function (e) { if (e.type === 'start') setTimeout(update, 50); });
            setInterval(function () { if (!raf) raf = requestAnimationFrame(update); }, 500);
        },

        // iOS рисует под статус-баром градиент цветом фона страницы (html/body), поверх
        // шапки. Красим фон страницы в цвет верха фона (с учётом затемнения 64%)
        tint: function (col) {
            var color = StatusBar.color;
            if (col) color = 'rgb(' + Math.round(col[0] * 0.36) + ',' + Math.round(col[1] * 0.36) + ',' + Math.round(col[2] * 0.36) + ')';
            this.color = color;
            this.paint();
        },

        paint: function () {
            if (!this.color) return;
            // Пока открыт плеер — чёрный: iOS заливает этим цветом поля по бокам видео на повёрнутом экране
            var c = document.documentElement.classList.contains('mobui-player-black') ? '#000' : Bg.color;
            [document.documentElement, document.body].forEach(function (el) {
                if (el) el.style.setProperty('background-color', c, 'important');
            });

            // Непрозрачный статус-бар iOS красит цветом theme-color — ставим тот же цвет,
            // что у фона под шапкой, чтобы статус-бар и шапка были одной полосой
            if (StatusBar.lockTheme) StatusBar.lockTheme();
        }
    };

    /* ------------------------------------------------------------------ */
    /* Шапка                                                               */
    /* ------------------------------------------------------------------ */

    var Header = {
        el: null,
        init: function () {
            var self = this;

            this.el = $(
                '<div class="mobui-head">' +
                    '<div class="mobui-head__leading">' +
                        '<div class="mobui-head__menu">' + icon('menu') + '</div>' +
                        '<div class="mobui-head__titles"><div class="mobui-head__title"></div><div class="mobui-head__sub"></div></div>' +
                    '</div>' +
                    '<div class="mobui-head__actions">' +
                        '<div class="mobui-head__bell">' + icon('bell-dot') + '</div>' +
                        '<div class="mobui-avatar mobui-head__avatar"></div>' +
                    '</div>' +
                '</div>'
            );

            $('.head').append(this.el);

            onTap(this.el.find('.mobui-head__menu'), function () { Drawer.open(); });
            onTap(this.el.find('.mobui-head__bell'), function () { Notify.open(); });
            onTap(this.el.find('.mobui-head__avatar'), function () { Lampa.Controller.toggle('settings'); });

            var title = $('.head .head__title');
            var sync = function () { self.setTitle(title.text()); };

            if (title.length && window.MutationObserver) {
                new MutationObserver(sync).observe(title[0], { childList: true, characterData: true, subtree: true });
            }

            sync();
            this.updateProfile();
            this.updateBell();

            setInterval(function () { self.updateBell(); }, 10000);
            window.addEventListener('resize', function () { self.fitTitle(); });
            setTimeout(function () { self.fitTitle(); }, 300);
        },
        // Подзаголовок под названием раздела — на странице онлайна там название фильма
        setSub: function (text) {
            this.el.find('.mobui-head__sub').text(text || '');
            this.el.toggleClass('mobui-head--sub', !!text);
        },
        setTitle: function (text) {
            text = (text || '').split(' - ')[0].trim();
            this.el.find('.mobui-head__title').text(text);
            this.fitTitle();
        },
        // Длинное название раздела («Історія переглядів») не обрезаем сразу: сначала уменьшаем
        // шрифт до 18px, и только если и так не влезает — многоточие
        fitTitle: function () {
            var el = this.el && this.el.find('.mobui-head__title')[0];
            if (!el) return;
            var size = 24;
            el.style.fontSize = '';
            el.style.lineHeight = '';
            if (!el.clientWidth) return;
            while (el.scrollWidth > el.clientWidth + 1 && size > 18) {
                size -= 1;
                el.style.fontSize = size + 'px';
                el.style.lineHeight = '32px';
            }
        },
        profileName: function () {
            var custom = Lampa.Storage.get('mobui_profile_name', '');
            if (custom) return custom;

            var acc = Lampa.Storage.get('account', '{}') || {};
            if (acc.profile && acc.profile.name) return acc.profile.name;
            if (acc.email) return acc.email.split('@')[0];

            return 'Lampa';
        },
        updateProfile: function () {
            var active = Profiles.active();
            var name = active && active.name ? String(active.name) : this.profileName();
            $('.mobui-avatar').not('.mobui-profiles__avatar').each(function () {
                Profiles.paint($(this), active && active.avatar, name);
            });
            $('.mobui-profile__name').text(name);
        },
        updateBell: function () {
            var count = 0;
            try { count = Feed.unread(); } catch (e) { }
            var bell = this.el.find('.mobui-head__bell').toggleClass('has-new', count > 0);

            // Вырез под точку: iOS не перерисовывает маску, если просто спрятать круг в ней,
            // и колокольчик оставался «надкушенным». Поэтому маску снимаем с иконки целиком
            var g = bell.find('[mask], [data-mask]');
            g.each(function () {
                if (!this.getAttribute('data-mask')) this.setAttribute('data-mask', this.getAttribute('mask'));
                if (count > 0) this.setAttribute('mask', this.getAttribute('data-mask'));
                else this.removeAttribute('mask');
            });
        }
    };

    /* ------------------------------------------------------------------ */
    /* Нижняя панель                                                       */
    /* ------------------------------------------------------------------ */

    var TabBar = {
        el: null,
        init: function () {
            var self = this;
            var tabs = [
                { id: 'main', icon: 'tab-home', label: Lampa.Lang.translate('title_main') },
                { id: 'search', icon: 'tab-search', label: Lampa.Lang.translate('search') },
                { id: 'favorite', icon: 'tab-bookmark', label: Lampa.Lang.translate('settings_input_links') },
                { id: 'settings', icon: 'tab-settings', label: Lampa.Lang.translate('menu_settings') }
            ];

            this.el = $('<div class="mobui-tabbar"><div class="mobui-tabbar__back">' + icon('chevron-left') + '</div><div class="mobui-tabbar__tabs"></div></div>');

            // Белая «пилюля» активного таба — отдельный слой, который плавно переезжает к нажатому табу
            this.el.find('.mobui-tabbar__tabs').append('<div class="mobui-tabbar__pill"></div>');
            tabs.forEach(function (tab) {
                var item = $('<div class="mobui-tab" data-tab="' + tab.id + '"><div class="mobui-tab__icon">' + icon(tab.icon) + '</div><div class="mobui-tab__label">' + esc(tab.label) + '</div></div>');
                // Пилюля едет сразу по нажатию, не дожидаясь, пока страница соберётся
                onTap(item, function () { self.mark(tab.id); self.go(tab.id); });
                self.el.find('.mobui-tabbar__tabs').append(item);
            });
            $(window).on('resize orientationchange', function () { setTimeout(function () { self.pill(); }, 50); });

            onTap(this.el.find('.mobui-tabbar__back'), function () { Lampa.Controller.back(); });

            $('body').append(this.el);

            Lampa.Listener.follow('activity', function (e) {
                if (e.type === 'start' || e.type === 'archive' || e.type === 'destroy') setTimeout(function () { self.update(); }, 50);
            });

            if (Lampa.Controller.listener) {
                Lampa.Controller.listener.follow('toggle', function () { setTimeout(function () { self.update(); }, 50); });
            }

            this.update();
        },
        // Закрывает всё, что открыто поверх страниц: меню, уведомления, поиск, настройки,
        // «Расширения», модальные окна. Идём «назад», пока не вернёмся к контенту
        closeOverlays: function () {
            Drawer.close(true);
            Notify.close(true);

            if ($('body').hasClass('search--open')) {
                try { Lampa.Search.close(); } catch (e) { }
            }

            for (var guard = 0; guard < 8; guard++) {
                var name = this.controller();
                if (!name || name === 'content' || name === 'head' || name.indexOf('mobui_') === 0) break;

                Lampa.Controller.back();
            }

            if (this.controller() !== 'content') Lampa.Controller.toggle('content');
        },
        controller: function () {
            try { return (Lampa.Controller.enabled() || {}).name || ''; }
            catch (e) { return ''; }
        },
        // Открыто что-то поверх страниц (окно Lampa, «Расширения» и т.п.)
        overlay: function () {
            var name = this.controller();
            return !!name && ['content', 'head', 'menu', 'mobui_drawer', 'mobui_sheet'].indexOf(name) < 0;
        },
        go: function (id) {
            if (id === 'search') {
                if ($('body').hasClass('search--open')) return;
                this.closeOverlays();
                Lampa.Search.open();
                return;
            }

            if (id === 'settings') {
                if ($('body').hasClass('settings--open')) return;
                this.closeOverlays();
                Lampa.Controller.toggle('settings');
                return;
            }

            var act = Lampa.Activity.active();
            var onMain = id === 'main' && act && act.component === 'main' && !$('body').hasClass('search--open') && !this.overlay();
            // Главная уже открыта под поиском или настройками — закрываем их и показываем её,
            // а не собираем главную заново (из-за этого возврат из поиска дёргался)
            var underOverlay = id === 'main' && act && act.component === 'main' && !onMain;

            this.closeOverlays();

            if (underOverlay) {
                var page = act.activity && act.activity.render ? $(act.activity.render()) : $();
                page.removeClass('mobui-reveal');
                if (page[0]) void page[0].offsetWidth;
                page.addClass('mobui-reveal');
                setTimeout(function () { page.removeClass('mobui-reveal'); }, 300);
                this.update();
                return;
            }

            // Уже на главной — не пересоздаём её, а просто поднимаемся наверх
            if (onMain) {
                var scroller = $('.activity--active .activity__body .scroll').eq(0)[0];
                if (scroller) {
                    try { scroller.scrollTo({ top: 0, behavior: 'smooth' }); }
                    catch (e) { MainScroll.set(scroller, 0); }
                }
                return;
            }

            var item = $('.menu .menu__item[data-action="' + id + '"]').eq(0);

            if (item.length) item.trigger('hover:enter');
            else if (id === 'main') {
                Lampa.Activity.push({ url: '', title: Lampa.Lang.translate('title_main'), component: 'main', source: Lampa.Storage.field('source') });
            }
        },
        current: function () {
            var body = $('body');
            if (body.hasClass('search--open')) return 'search';
            if (body.hasClass('settings--open')) return 'settings';

            var ctrl = this.controller();
            if (ctrl.indexOf('extensions') === 0 || ctrl.indexOf('settings') === 0) return 'settings';
            if (this.overlay()) return '';

            var act = Lampa.Activity.active();
            var comp = act && act.component;

            if (comp === 'main') return 'main';
            if (comp === 'bookmarks' || comp === 'mobui_favorites' || (comp === 'favorite' && act.type === 'book')) return 'favorite';

            return '';
        },
        update: function () {
            var cur = this.current();
            var body = $('body');

            // Только что нажали таб, а страница ещё собирается — не дёргаем пилюлю назад
            if (this.pending && Date.now() < this.pendingUntil && cur !== this.pending) cur = this.pending;
            else this.pending = '';

            this.el.find('.mobui-tab').each(function () {
                $(this).toggleClass('active', $(this).data('tab') === cur);
            });

            var canBack = body.hasClass('search--open') || body.hasClass('settings--open') || cur !== 'main';
            this.el.toggleClass('with-back', !!canBack);
            this.pill();

            Drawer.markActive();
        },

        mark: function (id) {
            this.pending = id;
            this.pendingUntil = Date.now() + 1500;
            this.el.find('.mobui-tab').each(function () { $(this).toggleClass('active', $(this).data('tab') === id); });
            this.pill();
        },

        pill: function () {
            var pill = this.el && this.el.find('.mobui-tabbar__pill');
            if (!pill || !pill.length) return;
            var tabs = this.el.find('.mobui-tab');
            var i = tabs.index(tabs.filter('.active'));
            if (i < 0) { pill.addClass('mobui-tabbar__pill--off'); return; }
            pill.removeClass('mobui-tabbar__pill--off');
            // Положение — в долях ряда (табы одинаковой ширины), чтобы пилюля сама подстраивалась,
            // пока ряд плавно сужается под выезжающую кнопку «Назад»
            pill[0].style.setProperty('--i', i);
            pill[0].style.setProperty('--n', tabs.length);
        }
    };

    /* ------------------------------------------------------------------ */
    /* Боковое меню                                                        */
    /* ------------------------------------------------------------------ */

    var MENU_ICONS = {
        main: 'm-home', movie: 'm-movies', tv: 'm-series', cartoon: 'm-cartoons', myperson: 'm-persons',
        catalog: 'm-catalogue', filter: 'm-filter', favorite: 'm-favorites', history: 'm-history',
        subscribes: 'm-subscriptions', timetable: 'm-schedule', mytorrents: 'm-torrents',
        settings: 'm-settings', about: 'm-info', console: 'm-console', edit: 'm-edit'
    };

    var DEFAULT_ORDER = ['main', 'feed', 'movie', 'cartoon', 'tv', 'myperson', 'catalog', 'filter', 'relise', 'anime', 'favorite', 'history', 'subscribes', 'timetable', 'mytorrents'];

    var Drawer = {
        el: null,
        menu: null,
        home: null,
        opened: false,
        editing: false,
        active: 'main',

        init: function () {
            var self = this;

            this.el = $(
                '<div class="mobui-drawer">' +
                    '<div class="mobui-drawer__scrim"></div>' +
                    '<div class="mobui-drawer__panel">' +
                        '<div class="mobui-drawer__body">' +
                            '<div class="mobui-profile"><div class="mobui-avatar"></div><div class="mobui-profile__name"></div></div>' +
                            // Место для профилей других плагинов — постоянный id, см. Profiles
                            '<div id="fluidity-profiles" class="mobui-profiles"></div>' +
                            '<div class="mobui-divider"></div>' +
                            '<div class="mobui-drawer__menu"></div>' +
                        '</div>' +
                        '<div class="mobui-edit">' +
                            '<div class="mobui-edit__head">' + esc(t('edit_menu')) + '</div>' +
                            '<div class="mobui-edit__list"></div>' +
                            '<div class="mobui-edit__buttons">' +
                                '<div class="mobui-btn mobui-btn--ghost mobui-edit__reset">' + esc(t('reset')) + '</div>' +
                                '<div class="mobui-btn mobui-btn--white mobui-edit__done">' + esc(t('done')) + '</div>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</div>'
            );

            $('body').append(this.el);

            onTap(this.el.find('.mobui-drawer__scrim'), function () {
                if (self.editing) self.stopEdit(false);
                self.close();
            });

            onTap(this.el.find('.mobui-edit__reset'), function () { self.resetEdit(); });
            onTap(this.el.find('.mobui-edit__done'), function () { self.stopEdit(true); });

            // Пункт меню выбран — сначала возвращаем меню на место, потом срабатывают обработчики пункта
            this.el[0].addEventListener('hover:enter', function (e) {
                var item = $(e.target).closest('.menu__item');
                if (!item.length || !self.opened) return;

                var action = item.data('action');
                if (action === 'edit') return;

                // Запоминаем пункт: следующая открытая страница будет «его»
                if (action) {
                    self.pending = action;
                    clearTimeout(self.pendingTimer);
                    self.pendingTimer = setTimeout(function () { self.pending = ''; }, 3000);
                }

                self.close();
            }, true);

            // Перехватываем стандартный редактор меню
            Lampa.Listener.follow('menu', function (e) {
                if (e.type === 'action' && e.action === 'edit') {
                    e.abort();
                    if (!self.opened) self.open();
                    self.startEdit();
                }
            });

            // Lampa сама вызывает меню (например, кнопкой «влево» с края) — открываем наше
            this.patchMenuController();

            // Страница, открытая из меню, помнит свой пункт — и при возврате «назад» тоже
            Lampa.Listener.follow('activity', function (e) {
                if (e.type !== 'start' || !e.object) return;
                if (self.pending && !e.object.mobuiMenu) {
                    e.object.mobuiMenu = self.pending;
                    self.pending = '';
                }
            });

            this.decorate();
        },

        patchMenuController: function () {
            var self = this;

            Lampa.Controller.add('mobui_drawer', {
                toggle: function () {
                    var panel = self.editing ? self.el.find('.mobui-edit') : self.el.find('.mobui-drawer__body');
                    Lampa.Controller.collectionSet(panel);
                    Lampa.Controller.collectionFocus(false, panel);
                },
                up: function () { if (Navigator.canmove('up')) Navigator.move('up'); },
                down: function () { if (Navigator.canmove('down')) Navigator.move('down'); },
                right: function () { self.close(); },
                back: function () {
                    if (self.editing) self.stopEdit(false);
                    else self.close();
                }
            });

            Lampa.Controller.add('menu', {
                toggle: function () { self.open(); },
                back: function () { self.close(); }
            });
        },

        getMenu: function () {
            if (!this.menu || !this.menu.length) this.menu = $('.menu').eq(0);
            return this.menu;
        },

        decorate: function () {
            var menu = this.getMenu();

            menu.find('.menu__item').each(function () {
                var item = $(this);
                var action = item.data('action');
                var name = MENU_ICONS[action];

                if (name && !item.data('mobui-icon')) {
                    item.find('.menu__ico').html(icon(name));
                    item.data('mobui-icon', true);
                }
            });
        },

        markActive: function () {
            var menu = this.getMenu();
            if (!menu) return;

            // Активен только пункт текущего раздела. На странице фильма, в поиске и т. п.
            // не подсвечиваем ничего
            var cur = TabBar.current ? TabBar.current() : '';
            var act = Lampa.Activity.active();
            var active = '';
            if (cur !== 'search' && cur !== 'settings' && act && act.mobuiMenu) active = act.mobuiMenu;
            else if (cur === 'main' || cur === 'favorite') active = cur;

            menu.find('.menu__item').removeClass('mobui-active');
            menu.find('.menu__item[data-action="' + active + '"]').eq(0).addClass('mobui-active');
        },

        open: function () {
            if (this.opened) return;

            var menu = this.getMenu();
            if (!menu.length) return;

            Notify.close(true);

            this.decorate();
            this.markActive();
            Profiles.render();
            Header.updateProfile();

            this.home = menu.parent();
            this.el.find('.mobui-drawer__menu').append(menu);

            this.opened = true;
            this.el.addClass('open');
            $('body').addClass('mobui-drawer-open');

            Lampa.Controller.toggle('mobui_drawer');
        },

        close: function (silent) {
            if (!this.opened) return;

            if (this.editing) this.stopEdit(false, true);

            if (this.home && this.home.length) this.home.append(this.getMenu());

            this.opened = false;
            this.el.removeClass('open');
            $('body').removeClass('mobui-drawer-open');

            if (!silent) Lampa.Controller.toggle('content');
        },

        /* --- Редактирование меню --- */

        startEdit: function () {
            var self = this;
            var list = this.el.find('.mobui-edit__list').empty();

            this.getMenu().find('.menu__list').eq(0).find('.menu__item').each(function () {
                list.append(self.editRow($(this)));
            });

            this.editing = true;
            this.el.addClass('editing');

            Lampa.Controller.toggle('mobui_drawer');
        },

        editRow: function (orig) {
            var self = this;
            var action = orig.data('action');
            var checked = !orig.hasClass('hidden');
            var ico = MENU_ICONS[action] ? icon(MENU_ICONS[action]) : orig.find('.menu__ico').html();

            var row = $(
                '<div class="mobui-edit-item selector' + (checked ? ' checked' : '') + '">' +
                    '<div class="mobui-edit-item__content">' +
                        '<div class="mobui-edit-item__check">' + icon('checkbox-on') + icon('checkbox-off') + '</div>' +
                        '<div class="mobui-edit-item__main">' +
                            '<div class="mobui-edit-item__icon">' + ico + '</div>' +
                            '<div class="mobui-edit-item__name"></div>' +
                        '</div>' +
                    '</div>' +
                    '<div class="mobui-edit-item__handle">' + icon('drag-handle') + '</div>' +
                '</div>'
            );

            row.find('.mobui-edit-item__name').text(orig.find('.menu__text').text().trim());
            row.data('orig', orig);
            row.data('action', action);

            var toggle = function () { row.toggleClass('checked'); };

            row.on('hover:enter', toggle);
            row.on('click', function (e) {
                if ($(e.target).closest('.mobui-edit-item__handle').length) return;
                if (e.originalEvent && e.originalEvent.mobuiHandled) return;
            });

            this.bindDrag(row);

            return row;
        },

        bindDrag: function (row) {
            var self = this;
            var handle = row.find('.mobui-edit-item__handle')[0];

            handle.addEventListener('pointerdown', function (e) {
                e.preventDefault();
                e.stopPropagation();

                var list = self.el.find('.mobui-edit__list');
                var startY = e.clientY;
                var rowH = row.outerHeight();
                var offset = 0;

                row.addClass('dragging');
                list.addClass('is-dragging');

                try { handle.setPointerCapture(e.pointerId); } catch (err) { }

                var move = function (ev) {
                    ev.preventDefault();
                    offset = ev.clientY - startY;

                    var prev = row.prev('.mobui-edit-item');
                    var next = row.next('.mobui-edit-item');

                    if (offset < -rowH / 2 && prev.length) {
                        row.insertBefore(prev);
                        startY -= rowH;
                        offset += rowH;
                    }
                    else if (offset > rowH / 2 && next.length) {
                        row.insertAfter(next);
                        startY += rowH;
                        offset -= rowH;
                    }

                    row.css('transform', 'translateY(' + offset + 'px)');
                };

                var up = function () {
                    handle.removeEventListener('pointermove', move);
                    handle.removeEventListener('pointerup', up);
                    handle.removeEventListener('pointercancel', up);

                    row.removeClass('dragging').css('transform', '');
                    list.removeClass('is-dragging');
                };

                handle.addEventListener('pointermove', move);
                handle.addEventListener('pointerup', up);
                handle.addEventListener('pointercancel', up);
            });

            handle.addEventListener('click', function (e) {
                e.stopPropagation();
            }, true);
        },

        resetEdit: function () {
            var list = this.el.find('.mobui-edit__list');
            var rows = list.children('.mobui-edit-item').get();

            rows.sort(function (a, b) {
                var ia = DEFAULT_ORDER.indexOf($(a).data('action'));
                var ib = DEFAULT_ORDER.indexOf($(b).data('action'));
                if (ia < 0) ia = 100 + rows.indexOf(a);
                if (ib < 0) ib = 100 + rows.indexOf(b);
                return ia - ib;
            });

            rows.forEach(function (r) { list.append(r); });
            list.children('.mobui-edit-item').addClass('checked');
        },

        stopEdit: function (save, silent) {
            if (!this.editing) return;

            if (save) {
                var target = this.getMenu().find('.menu__list').eq(0);
                var sort = [];
                var hide = [];

                this.el.find('.mobui-edit__list .mobui-edit-item').each(function () {
                    var row = $(this);
                    var orig = row.data('orig');
                    var name = orig.find('.menu__text').text().trim();
                    var visible = row.hasClass('checked');

                    target.append(orig);
                    orig.toggleClass('hidden', !visible);

                    sort.push(name);
                    if (!visible) hide.push(name);
                });

                Lampa.Storage.set('menu_sort', sort);
                Lampa.Storage.set('menu_hide', hide);
            }

            this.editing = false;
            this.el.removeClass('editing');

            if (!silent) Lampa.Controller.toggle('mobui_drawer');
        }
    };

    /* ------------------------------------------------------------------ */
    /* Карточки и ряды                                                     */
    /* ------------------------------------------------------------------ */

    var Cards = {
        wideTitles: [],

        init: function () {
            var self = this;

            this.wideTitles = ['title_continue', 'title_watched'].map(function (k) { return Lampa.Lang.translate(k); });

            this.scan(document.body);

            if (window.MutationObserver) {
                new MutationObserver(function (mutations) {
                    for (var i = 0; i < mutations.length; i++) {
                        var added = mutations[i].addedNodes;
                        for (var j = 0; j < added.length; j++) {
                            if (added[j].nodeType === 1) self.scan(added[j]);
                        }
                    }
                }).observe(document.body, { childList: true, subtree: true });
            }
        },

        scan: function (root) {
            var self = this;

            if (root.classList && root.classList.contains('items-line')) this.line(root);
            if (root.classList && root.classList.contains('card')) this.card(root);
            if (root.classList && root.classList.contains('items-line__more')) this.more(root);

            if (root.querySelectorAll) {
                var lines = root.querySelectorAll('.items-line');
                for (var i = 0; i < lines.length; i++) this.line(lines[i]);

                var cards = root.querySelectorAll('.card');
                for (var j = 0; j < cards.length; j++) this.card(cards[j]);

                var mores = root.querySelectorAll('.items-line__more');
                for (var k = 0; k < mores.length; k++) this.more(mores[k]);
            }
        },

        // Свой ряд «Продолжить просмотр» есть — стандартный (только сериалы) на этой странице прячем
        ownContinue: function (cardEl) {
            var line = $(cardEl).closest('.items-line');
            if (!line.length || line.hasClass('mobui-own-continue')) return;

            line.addClass('mobui-own-continue');
            var il = line.parent().children('.mobui-interested-line').first();
            if (il.length && line.next()[0] !== il[0]) il.insertAfter(line);
            this.hideDuplicates(line.parent());
        },

        // Ряд «Вы интересовались» — сразу под «Продолжить просмотр» (Lampa ставит ряды плагинов
        // по очереди регистрации, и он уезжал вниз). Ряд «Продолжить» может дорисоваться позже —
        // тогда его ownContinue подтянет этот ряд следом
        afterContinue: function (cardEl) {
            var line = $(cardEl).closest('.items-line');
            if (!line.length) return;
            line.addClass('mobui-interested-line');
            var cont = line.parent().children('.mobui-own-continue').first();
            if (cont.length && cont.next()[0] !== line[0]) line.insertAfter(cont);
        },

        hideDuplicates: function (body) {
            if (!body.children('.mobui-own-continue').length) return;
            body.children('.items-line.mobui-line--wide').not('.mobui-own-continue').addClass('mobui-hidden-line');
        },

        more: function (el) {
            var more = $(el);
            if (!more.find('.mobui-chevron').length) more.append('<span class="mobui-chevron">' + icon('chevron-right') + '</span>');
        },

        // Ставит «Продолжить просмотр» сразу после карусели
        moveWide: function (body) {
            var hero = body.children('.mobui-hero');
            if (!hero.length) return;

            var wide = body.children('.items-line.mobui-line--wide').not('.mobui-hidden-line');
            if (!wide.length) return;
            // Переставляем, только если ряд не на месте: перенос элемента сбрасывает
            // прокрутку ряда вбок и перерисовку — ряды дёргались при каждом возврате на главную
            if (hero.next()[0] !== wide[0]) hero.after(wide.eq(0));

            // «Вы интересовались» едет следом за «Продолжить просмотр»
            var il = body.children('.mobui-interested-line').first();
            if (il.length && wide.eq(0).next()[0] !== il[0]) il.insertAfter(wide.eq(0));
        },

        isWide: function (el) {
            var title = $(el).find('.items-line__title').eq(0).text().trim();
            return this.wideTitles.indexOf(title) >= 0;
        },

        line: function (el) {
            if (el.mobui_line) return;
            el.mobui_line = true;

            // Ряд, который заменяет слайдер, прячем сразу, как только Lampa его вставила: иначе он
            // успевал показаться, а Lampa прокручивала главную к нему (он первый в её списке рядов)
            try {
                if (Hero.on()) {
                    var tt = $(el).find('.items-line__title').eq(0).text().trim();
                    if (tt && tt === Lampa.Lang.translate('title_now_watch')) el.classList.add('mobui-hero-source');
                    // «Вы интересовались» — сразу на место, под «Продолжить просмотр»
                    if (tt && tt === t('interested')) {
                        el.classList.add('mobui-interested-line');
                        var cont = $(el).parent().children('.mobui-own-continue, .items-line.mobui-line--wide').not('.mobui-hidden-line').first();
                        if (cont.length && cont.next()[0] !== el) $(el).insertAfter(cont);
                    }
                }
            } catch (e) { }

            if (this.isWide(el)) {
                el.classList.add('mobui-line--wide');
                // карточки, которые успели оформить как обычные постеры, переделываем (широкие не трогаем)
                $(el).find('.card').each(function () { if (this.mobui_card && !this.mobui_wide) { this.mobui_card = false; $(this).find('.mobui-card').remove(); } });
                this.scan(el);

                var self = this;
                self.hideDuplicates($(el).parent());
                self.moveWide($(el).parent());
                setTimeout(function () {
                    self.hideDuplicates($(el).parent());
                    self.moveWide($(el).parent());
                }, 0);
            }
        },

        card: function (el) {
            if (el.mobui_card) return;

            var data = el.card_data;
            if (!data) return;

            el.mobui_card = true;
            el.classList.add('mobui-card-el');

            // Полный список (сетка): TMDB в трендах отдаёт один и тот же фильм на соседних страницах,
            // Lampa дописывает страницы подряд — повтор прячем
            var grid = el.parentNode;
            if (grid && grid.classList && (grid.classList.contains('mapping--grid') || grid.classList.contains('category-full')) && data.id) {
                var seen = grid.mobui_seen || (grid.mobui_seen = {});
                var gkey = (isSeries(data) ? 'tv' : 'movie') + ':' + data.id;
                if (seen[gkey] && seen[gkey] !== el && document.body.contains(seen[gkey])) { el.classList.add('mobui-dup'); return; }
                seen[gkey] = el;
            }

            if (data.mobui_continue) this.ownContinue(el);
            if (data.mobui_interested) this.afterContinue(el);

            var view = $(el).find('.card__view');
            // Ряд мог ещё не получить класс широкого — проверяем по названию, чтобы не оформлять
            // карточку дважды (сначала постером, потом широкой): это и было дёрганье в «Продолжить»
            var lineEl = $(el).closest('.items-line')[0];
            var wide = !!lineEl && (lineEl.classList.contains('mobui-line--wide') || this.isWide(lineEl));
            el.mobui_wide = wide;
            var person = isPerson(data);

            // Бейджи: тип + качество
            if (!person) {
                var badges = badge(isSeries(data) ? t('series') : t('movie'));
                var q = cardQuality(data);
                if (q) badges += badge(q);

                var box = $('<div class="mobui-card mobui-badges">' + badges + '</div>');
                view.append(box);

                if (!q) {
                    el.mobui_qkey = Quality.key(data);
                    el.mobui_qapply = function (quality) {
                        var b = box.find('.mobui-badge--q');
                        if (b.length) b.text(quality);
                        else box.append(badge(quality, 'mobui-badge--q'));
                    };
                    Quality.watch(el, data, el.mobui_qapply);
                }
            }

            // Рейтинг со звездой
            var vote = cardVote(data);
            if (vote && !person) view.append('<div class="mobui-card mobui-card__rating">' + rating(vote) + '</div>');

            // Подпись: жанр • год
            if (!person) {
                var meta = metaLine([cardGenre(data), cardYear(data)]);
                var metaEl = $('<div class="mobui-card mobui-meta">' + meta + '</div>');
                $(el).find('.card__title').after(metaEl);
                // Карточки из закладок и истории Lampa хранит без жанров — берём жанр из TMDB
                if (!cardGenre(data) && !wide && data.id) {
                    try { Art.get(data, function (art) { if (art && art.genre) metaEl.html(metaLine([art.genre.charAt(0).toUpperCase() + art.genre.slice(1), cardYear(data)])); }); } catch (e) { }
                }
            }

            if (wide) this.wide(el, data, view);
        },

        widePick: {},
        logoLight: {},
        shown: {},

        // Картинка, которую уже показывали в этом запуске, появляется сразу, без проявления
        setShown: function (img, src) {
            img.attr('src', src);
            if (this.shown[src]) img.addClass('loaded');
            else img.one('load', function () { Cards.shown[src] = true; });
        },

        wide: function (el, data, view) {
            // Кадр — случайный из первых трёх на TMDB (без текста), по центру — логотип
            var img = $('<img class="mobui-card mobui-wide-img" />');
            var logo = $('<img class="mobui-card mobui-wide-logo" />');

            img.on('load', function () { img.addClass('loaded'); });
            logo.on('load', function () {
                if (Art.isDark(logo[0])) { logo.addClass('mobui-wide-logo--light'); Cards.logoLight[logo.attr('src')] = true; }
                logo.addClass('loaded');
            });

            // Логотип читаем на любом кадре: картинку загружаем с CORS, чтобы узнать её яркость.
            // Если сервер картинок CORS не даёт — грузим как обычно, без проверки
            logo[0].crossOrigin = 'anonymous';
            logo.on('error', function () {
                if (logo[0].crossOrigin) {
                    var src = logo.attr('src');
                    logo[0].removeAttribute('crossorigin');
                    logo.attr('src', src);
                }
            });

            view.prepend(img);
            view.append(logo);

            Art.get(data, function (art) {
                // Жанр перед годом (в истории Lampa жанров нет)
                var meta = $(el).find('.mobui-meta');
                if (art.genre && meta.length && !cardGenre(data)) meta.html(metaLine([art.genre, cardYear(data)])).show();

                var list = art.backdrops.length ? art.backdrops : (data.backdrop_path ? [data.backdrop_path] : []);
                // Кадр выбираем случайно один раз за запуск: при новой отрисовке карточки — тот же
                var key = (isSeries(data) ? 'tv' : 'movie') + '_' + data.id;
                var pick = Cards.widePick[key];
                if (pick === undefined || pick >= list.length) pick = Cards.widePick[key] = Math.floor(Math.random() * list.length);
                if (list.length) Cards.setShown(img, tmdbImg(list[pick], 'w780'));
                if (art.logo) {
                    var lsrc = tmdbImg(art.logo, 'w500');
                    if (Cards.logoLight[lsrc]) logo.addClass('mobui-wide-logo--light');
                    Cards.setShown(logo, lsrc);
                }
            });

            var percent = 0;
            var episode = '';
            var times = '';

            try {
                var tl = Lampa.Timeline.watched(data, true);

                if (isSeries(data)) {
                    var info = (Feed.tvinfo || {})[data.id];
                    var last = resumeAt(data, info && info.seasons);
                    if (last) {
                        percent = last.percent || 0;
                        episode = metaLine(['S' + last.season, 'E' + last.episode]);
                    }
                }
                else if (tl) {
                    // Lampa хранит целый процент: меньше 1% — это 0, и шкалы не было.
                    // Считаем по времени, а совсем короткому просмотру даём заметный минимум
                    percent = tl.duration > 0 && tl.time > 0 ? tl.time / tl.duration * 100 : (tl.percent || 0);
                    if (tl.time > 0) percent = Math.max(percent, 2);

                    // Где остановился и сколько идёт фильм: 00:30:00 • 01:45:00
                    if (tl.time > 0) times = esc(hms(tl.time));
                }
            } catch (e) { }

            // Прогресс — только у фильмов: у сериалов вместо него сезон и серия
            if (percent && !isSeries(data)) {
                view.addClass('mobui-has-progress');
                view.append('<div class="mobui-card mobui-progress"><div style="width:' + Math.min(100, percent) + '%"></div></div>');
            }

            // На обложке справа, в ряд с рейтингом: глазик + где остановился (фильм) или сезон/серия
            var watch = isSeries(data) ? episode : times;
            if (watch) {
                view.append('<div class="mobui-card mobui-wide-watch' + (isSeries(data) ? ' mobui-wide-watch--series' : '') + '">' + icon('episode') + '<div class="mobui-wide-watch__text">' + watch + '</div></div>');
            }
        }
    };


    /* ------------------------------------------------------------------ */
    /* Кадры и логотипы с TMDB                                             */
    /* ------------------------------------------------------------------ */

    var Art = {
        CACHE_KEY: 'mobui_art_v2',
        TTL: 7 * 24 * 3600 * 1000,
        cache: null,
        waiting: {},

        load: function () {
            if (this.cache) return;
            // кэш 0.3.75–0.3.78 больше не нужен
            try { localStorage.removeItem('mobui_art_v3'); } catch (e) { }
            try { this.cache = JSON.parse(localStorage.getItem(this.CACHE_KEY) || '{}') || {}; }
            catch (e) { this.cache = {}; }
        },

        save: function () {
            var self = this;
            clearTimeout(this.timer);
            this.timer = setTimeout(function () {
                var keys = Object.keys(self.cache);
                if (keys.length > 400) {
                    keys.sort(function (a, b) { return self.cache[a].t - self.cache[b].t; });
                    keys.slice(0, keys.length - 300).forEach(function (k) { delete self.cache[k]; });
                }
                try { localStorage.setItem(self.CACHE_KEY, JSON.stringify(self.cache)); } catch (e) { }
            }, 1000);
        },

        // Тёмный логотип (как синяя надпись The Odyssey) на кадре не читается —
        // такие перекрашиваем в белый
        isDark: function (img) {
            try {
                var w = 48, h = Math.max(8, Math.round(48 * img.naturalHeight / Math.max(1, img.naturalWidth)));
                var canvas = document.createElement('canvas');
                canvas.width = w; canvas.height = h;
                var ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, w, h);

                var px = ctx.getImageData(0, 0, w, h).data;
                var sum = 0, n = 0, soft = 0;

                for (var i = 0; i < px.length; i += 4) {
                    var a = px[i + 3];
                    if (a > 10 && a < 200) soft++;
                    if (a < 128) continue;
                    sum += (0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]) / 255;
                    n++;
                }

                if (!(n > 0 && sum / n < 0.55)) return false;
                // Белый силуэт годится только для «чистых» логотипов-надписей. Если у логотипа есть
                // подложка (закрашена большая часть кадра) или мягкие тени и свечение
                // (много полупрозрачных пикселей), силуэт превращается в белое пятно — такой не трогаем
                var cover = n / (w * h);
                if (cover > 0.5 || soft > n * 0.35) return false;
                return true;
            } catch (e) { return false; }
        },

        // Логотип: на языке интерфейса, затем английский, затем любой
        pickLogo: function (logos) {
            var lang = (Lampa.Storage.field('tmdb_lang') || Lampa.Storage.get('language', 'ru') || 'ru').split(/[-_]/)[0];
            var order = [lang, 'en', null];

            for (var i = 0; i < order.length; i++) {
                var found = logos.filter(function (l) { return (l.iso_639_1 || null) === order[i] && !/\.svg$/i.test(l.file_path); });
                if (found.length) return found[0].file_path;
            }

            return logos.length ? logos[0].file_path : '';
        },

        // Постер без текста для «Постера на всю ширину». В старых записях кэша его нет —
        // дозапрашиваем только его, а не сбрасываем весь кэш (иначе все карточки грузились заново)
        poster: function (card, cb) {
            var self = this;
            this.get(card, function (art) {
                if (art.poster !== undefined) return cb(art.poster);
                var method = (isSeries(card) ? 'tv' : 'movie') + '/' + card.id + '/images?include_image_language=null';
                var done = function (p) {
                    art.poster = p || '';
                    var key = (isSeries(card) ? 'tv' : 'movie') + '_' + card.id;
                    if (self.cache[key]) { self.cache[key].poster = art.poster; self.save(); }
                    cb(art.poster);
                };
                try {
                    Lampa.Api.sources.tmdb.get(method, {}, function (json) {
                        var list = (json.posters || []).filter(function (b) { return !b.iso_639_1; });
                        done(list.length ? list[0].file_path : '');
                    }, function () { done(''); });
                } catch (e) { done(''); }
            });
        },

        get: function (card, cb) {
            this.load();

            var key = (isSeries(card) ? 'tv' : 'movie') + '_' + card.id;
            var c = this.cache[key];

            if (c && Date.now() - c.t < this.TTL) return cb(c);

            if (this.waiting[key]) return this.waiting[key].push(cb);
            this.waiting[key] = [cb];

            var self = this;
            var lang = (Lampa.Storage.field('tmdb_lang') || Lampa.Storage.get('language', 'ru') || 'ru').split(/[-_]/)[0];
            // Одним запросом: карточка (жанры — в истории Lampa их не хранит) + кадры и логотипы
            var method = (isSeries(card) ? 'tv' : 'movie') + '/' + card.id + '?append_to_response=images&include_image_language=' + lang + ',en,null';

            var finish = function (art) {
                var cbs = self.waiting[key] || [];
                delete self.waiting[key];
                cbs.forEach(function (f) { try { f(art); } catch (e) { } });
            };

            try {
                Lampa.Api.sources.tmdb.get(method, {}, function (json) {
                    var images = json.images || json;

                    // Кадры без текста — в том порядке, как на сайте TMDB, первые три
                    var backs = (images.backdrops || []).filter(function (b) { return !b.iso_639_1; });
                    if (!backs.length) backs = images.backdrops || [];

                    // Постер без текста — для обложки «Полный кавер» на странице онлайна
                    var posters = (images.posters || []).filter(function (b) { return !b.iso_639_1; });

                    var art = {
                        backdrops: backs.slice(0, 3).map(function (b) { return b.file_path; }),
                        poster: posters.length ? posters[0].file_path : '',
                        logo: self.pickLogo(images.logos || []),
                        genre: json.genres && json.genres.length ? json.genres[0].name : '',
                        t: Date.now()
                    };

                    self.cache[key] = art;
                    self.save();
                    finish(art);
                }, function () {
                    finish({ backdrops: [], logo: '' });
                });
            } catch (e) { finish({ backdrops: [], logo: '' }); }
        }
    };

    /* ------------------------------------------------------------------ */
    /* Качество из торрентов                                               */
    /* ------------------------------------------------------------------ */

    // Лучшее качество, в котором фильм уже раздают, берётся из того же парсера,
    // что и торренты в Lampa (у Lampac это JacRed). Результат кешируется на сутки
    var Quality = {
        CACHE_KEY: 'mobui_quality_v5',
        TTL_FOUND: 24 * 3600 * 1000,
        TTL_EMPTY: 2 * 3600 * 1000,
        KEEP: 30 * 24 * 3600 * 1000,
        MAX_PARALLEL: 6,
        RETRY_DELAYS: [8000, 25000],

        cache: null,
        queue: [],
        waiting: {},
        retries: {},
        active: 0,
        observer: null,
        saveTimer: null,

        init: function () {
            var self = this;

            try { this.cache = JSON.parse(localStorage.getItem(this.CACHE_KEY) || '{}') || {}; }
            catch (e) { this.cache = {}; }

            if (window.IntersectionObserver) {
                this.observer = new IntersectionObserver(function (entries) {
                    entries.forEach(function (entry) {
                        if (!entry.isIntersecting) return;
                        self.observer.unobserve(entry.target);
                        var job = entry.target.mobui_quality_job;
                        if (job) job();
                    });
                }, { rootMargin: '200px' });
            }
        },

        enabled: function () {
            var v = Lampa.Storage.get('mobui_quality', 'true');
            return v !== false && v !== 'false';
        },

        parser: function () {
            var url = Lampa.Storage.field('jackett_url') || '';
            if (!url) return null;

            try { url = Lampa.Utils.checkEmptyUrl(url); }
            catch (e) { if (!/^https?:/.test(url)) url = location.protocol + '//' + url; }

            return { url: url.replace(/\/+$/, '').replace('jacred.xyz', 'jac.red'), key: Lampa.Storage.field('jackett_key') || '' };
        },

        key: function (card) {
            return (isSeries(card) ? 'tv' : 'movie') + '_' + card.id;
        },

        // Сменился токен — забываем пустые результаты, чтобы перепроверить с Alloha
        reset: function () {
            var self = this;
            Object.keys(this.cache).forEach(function (k) { if (!self.cache[k].q) delete self.cache[k]; });
            try { localStorage.setItem(this.CACHE_KEY, JSON.stringify(this.cache)); } catch (e) { }
        },

        // Запись из кеша: показываем сразу, даже устаревшую; fresh — можно не перепроверять
        entry: function (card) {
            var c = this.cache[this.key(card)];
            if (!c) return null;
            var age = Date.now() - c.t;
            if (age > this.KEEP) return null;
            return { q: c.q, fresh: age < (c.q ? this.TTL_FOUND : this.TTL_EMPTY) };
        },

        store: function (card, q) {
            var self = this;
            this.cache[this.key(card)] = { q: q || '', t: Date.now() };

            clearTimeout(this.saveTimer);
            this.saveTimer = setTimeout(function () {
                var keys = Object.keys(self.cache);
                if (keys.length > 1500) {
                    keys.sort(function (a, b) { return self.cache[a].t - self.cache[b].t; });
                    keys.slice(0, keys.length - 1200).forEach(function (k) { delete self.cache[k]; });
                }
                try { localStorage.setItem(self.CACHE_KEY, JSON.stringify(self.cache)); } catch (e) { }
            }, 1000);
        },

        /* Разбор названий раздач */
        resolution: function (item) {
            var info = item.Info || {};
            if (info.quality) return info.quality;

            var t = item.Title || '';
            if (/\b(2160p|4k|uhd)\b/i.test(t)) return 2160;
            if (/\b(1080[pi]|fhd)\b/i.test(t)) return 1080;
            if (/\b720p\b/i.test(t)) return 720;
            if (/\b(480p|576p|dvdrip|satrip|tvrip|vhsrip)\b/i.test(t)) return 480;
            return 0;
        },

        isCam: function (item) {
            return /\b(cam|camrip|hdcam|ts|hdts|telesync|tc|telecine|screener|scr)\b/i.test(item.Title || '');
        },

        best: function (results, card) {
            var self = this;
            var year = parseInt(cardYear(card), 10);
            var res = 0;
            var cam = false;
            var any = false;

            results.forEach(function (item) {
                var title = item.Title || '';

                // Чужие раздачи с другим годом выпуска отбрасываем
                if (year) {
                    var years = title.match(/\b(19[2-9]\d|20[0-4]\d)\b/g);
                    if (years && !years.some(function (y) { return Math.abs(parseInt(y, 10) - year) <= 1; })) return;
                }

                if (item.Seeders === 0 && results.length > 5) return;

                any = true;

                if (self.isCam(item)) { cam = true; return; }

                var r = self.resolution(item);
                if (r > res) res = r;
            });

            if (res >= 2160) return '4K';
            if (res >= 1080) return 'FHD';
            if (res >= 720) return 'HD';
            if (res > 0) return 'SD';
            if (cam && any) return 'CamRip';
            return '';
        },

        // Публичный JacRed: сам разбирает качество раздач (поле quality) и ищет точно
        // по названию и году — так же получают качество другие плагины Lampa
        JACRED: 'https://jac.red',

        bestJac: function (list, card) {
            var self = this;
            var year = parseInt(cardYear(card), 10);
            var series = isSeries(card);
            var res = 0, cam = false, any = false;

            list.forEach(function (item) {
                // У сериала каждый сезон со своим годом: отбрасываем только раздачи старше премьеры
                if (year && item.relased && (series ? item.relased < year - 1 : Math.abs(item.relased - year) > 1)) return;

                any = true;

                if (self.isCam({ Title: item.title })) { cam = true; return; }

                var q = item.quality || self.resolution({ Title: item.title });
                if (q > res) res = q;
            });

            if (res >= 2160) return '4K';
            if (res >= 1080) return 'FHD';
            if (res >= 720) return 'HD';
            if (res > 0) return 'SD';
            if (cam && any) return 'CamRip';
            return '';
        },

        request: function (url, parse, done) {
            var finished = false;
            var finish = function (q) { if (finished) return; finished = true; done(q); };

            var xhr = new XMLHttpRequest();
            xhr.open('GET', url, true);
            xhr.timeout = 15000;
            xhr.onload = function () {
                if (xhr.status !== 200) return finish(null);
                try { finish(parse(JSON.parse(xhr.responseText))); }
                catch (e) { finish(null); }
            };
            xhr.onerror = xhr.ontimeout = function () { finish(null); };
            xhr.send();
        },

        // Порядок: Alloha (по TMDB ID, если задан токен) → JacRed
        fetch: function (card, done) {
            var self = this;

            this.fetchAlloha(card, function (q) {
                if (q) done(q);
                else self.fetchJac(card, done);
            });
        },

        ALLOHA: 'https://apbugall.org',

        bestAlloha: function (data) {
            if (!data) return '';

            var res = 0;
            var uhd = data.flags && data.flags.uhd;

            (data.translations || []).forEach(function (tr) {
                if (tr.uhd) uhd = true;
                (tr.resolutions || []).forEach(function (r) { if (r > res) res = r; });
            });

            if (uhd || res >= 2160) return '4K';
            if (res >= 1080) return 'FHD';
            if (res >= 720) return 'HD';

            var names = [].concat(data.quality || []).concat((data.translations || []).map(function (tr) { return tr.quality || ''; })).join(' ');

            if (/\b(cam|camrip|ts|telesync|tc|hdcam|hdts)\b/i.test(names)) return 'CamRip';
            if (/2160|4k|uhd/i.test(names)) return '4K';
            if (/1080/i.test(names)) return 'FHD';
            if (/720/i.test(names)) return 'HD';
            if (res > 0) return 'SD';

            return '';
        },

        // Сериалы в Alloha бывают в разных категориях (serial, tv-show, anime-serial) —
        // пробуем по очереди, пока не найдём
        fetchAlloha: function (card, done) {
            var self = this;
            Alloha.get(card, function (data) { done(data ? self.bestAlloha(data) : ''); });
        },

        fetchJac: function (card, done) {
            var self = this;
            var title = card.title || card.name || '';
            var original = card.original_title || card.original_name || title;
            var year = cardYear(card);

            var url = this.JACRED + '/api/v1.0/torrents?search=' + encodeURIComponent(original || title) +
                (title && title !== original ? '&altname=' + encodeURIComponent(title) : '') +
                '&exact=true&type=' + (isSeries(card) ? 'serial' : 'movie') +
                (year && !isSeries(card) ? '&relased=' + year : '');

            this.request(url, function (json) {
                return self.bestJac(Array.isArray(json) ? json : [], card);
            }, function (q) {
                // JacRed недоступен — спрашиваем парсер из настроек Lampa
                if (q === null) self.fetchParser(card, done);
                else done(q);
            });
        },

        fetchParser: function (card, done) {
            var p = this.parser();
            if (!p) return done(null);

            var title = card.title || card.name || '';
            var original = card.original_title || card.original_name || title;
            var year = cardYear(card);

            var url = p.url + '/api/v2.0/indexers/all/results?apikey=' + encodeURIComponent(p.key) +
                '&Query=' + encodeURIComponent(original || title) +
                '&title=' + encodeURIComponent(title) +
                '&title_original=' + encodeURIComponent(original) +
                '&year=' + encodeURIComponent(year || '0000') +
                '&is_serial=' + (isSeries(card) ? '2' : '1') +
                '&Category[]=' + (isSeries(card) ? '5000' : '2000');

            var self = this;

            this.request(url, function (json) {
                return self.best(json.Results || [], card);
            }, done);
        },

        pump: function () {
            var self = this;

            while (this.active < this.MAX_PARALLEL && this.queue.length) {
                var card = this.queue.shift();
                var key = this.key(card);

                this.active++;

                (function (card, key) {
                    self.fetch(card, function (q) {
                        self.active--;

                        // null — парсер не ответил (таймаут, 502): не кешируем и пробуем позже ещё раз
                        if (q === null) {
                            var n = self.retries[key] || 0;
                            if (n < self.RETRY_DELAYS.length) {
                                self.retries[key] = n + 1;
                                setTimeout(function () { self.queue.push(card); self.pump(); }, self.RETRY_DELAYS[n]);
                                self.pump();
                                return;
                            }
                        }
                        else self.store(card, q);

                        delete self.retries[key];

                        var cbs = self.waiting[key] || [];
                        delete self.waiting[key];
                        cbs.forEach(function (cb) { try { cb(q || ''); } catch (e) { } });

                        if (q) self.broadcast(key, q);

                        self.pump();
                    });
                })(card, key);
            }
        },

        // Сразу отдаёт качество из кеша (если есть) и в фоне обновляет устаревшее
        get: function (card, cb, first) {
            if (!card || !card.id || !this.enabled()) return;

            var c = this.entry(card);
            if (c && c.q) cb(c.q);
            if (c && c.fresh) return;

            var key = this.key(card);

            if (this.waiting[key]) { this.waiting[key].push(function (v) { if (v) cb(v); }); return; }

            this.waiting[key] = [function (v) { if (v) cb(v); }];
            if (first) this.queue.unshift(card);
            else this.queue.push(card);
            this.pump();
        },

        // Один и тот же фильм бывает в нескольких рядах: бейдж получают все его карточки
        broadcast: function (key, q) {
            $('.mobui-card-el').each(function () {
                if (this.mobui_qkey === key && this.mobui_qapply) this.mobui_qapply(q);
            });
            $('.mobui-hero__slide').each(function () {
                if (this.mobui_qkey === key && this.mobui_qapply) this.mobui_qapply(q);
            });
        },

        // Запрос — только когда карточка попала на экран
        // Запрашиваем сразу при появлении карточки, не дожидаясь прокрутки до неё
        watch: function (el, card, cb) {
            this.get(card, cb);
        }
    };

    /* ------------------------------------------------------------------ */
    /* «Продолжить просмотр» на главной: фильмы и сериалы                  */
    /* ------------------------------------------------------------------ */

    // В Lampa на главной этот ряд показывает только сериалы. Как в макете,
    // собираем свой: всё из истории просмотра (кроме досмотренного и брошенного)
    var Continue = {
        registered: false,

        // Покажет ли Lampa ряд «Рекомендуем посмотреть» (та же проверка, что в её recomend.js)
        hasRecomend: function (params) {
            try {
                if (params && params.url == 'anime') return false;
                var on = Lampa.Storage.get('content_rows_recomend_watch', 'true');
                if (on === false || on === 'false') return false;
                var all = Lampa.Storage.get('recomends_list', '[]') || [];
                var hist = Lampa.Favorite.get({ type: 'history' }) || [];
                return all.some(function (e) {
                    return !(e.number_of_seasons || e.first_air_date) && !hist.some(function (h) { return h.id == e.id; });
                });
            } catch (e) { return false; }
        },

        register: function () {
            if (this.registered || !Lampa.ContentRows || !Lampa.ContentRows.add) return;
            this.registered = true;

            Lampa.ContentRows.add({
                name: 'mobui_continue',
                title: Lampa.Lang.translate('title_continue'),
                index: 1,
                screen: ['main'],
                call: function (params) {
                    // Встаём туда же, где Lampa ставит свой ряд: после «Сейчас смотрят»
                    // и «Рекомендуем посмотреть» (если он есть)
                    this.index = 1 + (Continue.hasRecomend(params) ? 1 : 0);
                    var results = Continue.items();
                    if (!results.length) return;

                    return function (call) {
                        call({ results: results, title: Lampa.Lang.translate('title_continue') });
                    };
                }
            });

            // «Вы интересовались»: открывали и нажимали серию, но смотреть не начали
            Lampa.ContentRows.add({
                name: 'mobui_interested',
                title: t('interested'),
                index: 2,
                screen: ['main'],
                call: function (params) {
                    var results = Continue.interested();
                    this.index = 1 + (Continue.hasRecomend(params) ? 1 : 0) + (Continue.items().length ? 1 : 0);
                    if (!results.length) return;

                    return function (call) {
                        call({ results: results, title: t('interested') });
                    };
                }
            });
        },

        // none — не начинали, active — смотрят, done — досмотрено до титров
        progress: function (c) {
            if (isSeries(c)) return stoppedAt(c) ? 'active' : 'none';
            try {
                var tl = Lampa.Timeline.watched(c, true);
                if (!tl || !(tl.percent > 0 || tl.time > 0)) return 'none';
                if (tl.percent > 0 && tl.percent >= doneAt(tl.duration > 0 ? tl.duration / 60 : c.runtime)) return 'done';
            } catch (e) { }
            return 'active';
        },

        // Lampa кладёт в историю только то, что начали играть, а страницу онлайна, открытую
        // нашей кнопкой «Смотреть», не запоминает — поэтому открытые фильмы сюда не попадали.
        // Свой короткий список открытых страниц (историю Lampa и CUB не трогаем)
        OPENED: 'mobui_opened',

        opened: function () {
            try {
                var a = JSON.parse(localStorage.getItem(this.OPENED) || '[]');
                // жанры берём только по genre_ids: в карточку страницы онлайна Lampa дописывает заглушки
                return Array.isArray(a) ? a.map(function (c) { if (c) delete c.genres; return c; }) : [];
            } catch (e) { return []; }
        },

        // open(card) — с карточки, по которой нажали (чистые данные TMDB).
        // touch — со страницы онлайна: только поднять наверх, данные карточки не трогать
        open: function (m, touch) {
            if (!m || !m.id || !(m.poster_path || m.backdrop_path)) return;
            var key = (isSeries(m) ? 'tv' : 'movie') + m.id;
            var list = this.opened();
            var old = list.filter(function (x) { return (isSeries(x) ? 'tv' : 'movie') + x.id === key; })[0];
            if (touch && old && list[0] === old) return;
            var c = old;
            if (!touch || !old) {
                var keep = ['id', 'title', 'name', 'original_title', 'original_name', 'poster_path', 'backdrop_path', 'release_date',
                    'first_air_date', 'vote_average', 'genre_ids', 'original_language', 'number_of_seasons', 'source', 'imdb_id'];
                c = {};
                keep.forEach(function (k) { if (m[k] !== undefined) c[k] = m[k]; });
            }
            list = list.filter(function (x) { return (isSeries(x) ? 'tv' : 'movie') + x.id !== key; });
            list.unshift(c);
            try { localStorage.setItem(this.OPENED, JSON.stringify(list.slice(0, 40))); } catch (e) { }
            var self = this;
            // ряд на главной обновляем сразу, пока она скрыта, — при возврате всё уже на месте
            setTimeout(function () { self.inject(c); }, 400);
        },

        inject: function (m) {
            if (this.progress(m) !== 'none') return;
            try {
                (Lampa.Activity.all() || []).forEach(function (a) {
                    if (!a || a.component !== 'main' || !a.activity) return;
                    var root = $(a.activity.render());
                    if (root.hasClass('activity--active')) return;
                    var line = root.find('.mobui-interested-line').first();
                    if (!line.length) return;
                    var body = line.find('.scroll__body').first();
                    var same = function () { var d = this.card_data; return d && d.id == m.id && isSeries(d) === isSeries(m); };
                    var ex = body.children('.card').filter(same).first();
                    if (ex.length) {
                        if (body.children('.card').first()[0] !== ex[0]) body.prepend(ex);
                    } else {
                        var data = $.extend(true, {}, m);
                        data.mobui_interested = true;
                        var at = 0;
                        var open = function () {
                            if (Date.now() - at < 800) return;
                            at = Date.now();
                            Lampa.Activity.push({ url: '', component: 'full', id: data.id, method: isSeries(data) ? 'tv' : 'movie', card: data, source: data.source || 'tmdb' });
                        };
                        data.params = { emit: { onEnter: open } };
                        var c = Lampa.Maker.make('Card', data);
                        c.create();
                        var el = c.render(true);
                        if (!el.card_data) el.card_data = data;
                        el.addEventListener('click', function () { open(); });
                        body.prepend(el);
                        try { if (c.visible) c.visible(); } catch (e) { }
                    }
                    var sc = body.closest('.scroll')[0];
                    if (sc) sc.scrollLeft = 0;
                });
            } catch (e) { }
        },

        interested: function () {
            var self = this;
            var skip = {};
            try {
                (Lampa.Favorite.get({ type: 'viewed' }) || []).concat(Lampa.Favorite.get({ type: 'thrown' }) || []).forEach(function (c) { if (c) skip[c.id] = true; });
            } catch (e) { }
            // открытые недавно — первыми, потом история Lampa; без повторов
            var seen = {}, out = [];
            this.opened().concat(this.base()).forEach(function (c) {
                if (!c || !c.id || skip[c.id]) return;
                var k = (isSeries(c) ? 'tv' : 'movie') + c.id;
                if (seen[k]) return;
                seen[k] = true;
                if ((c.poster_path || c.backdrop_path) && self.progress(c) === 'none') out.push(c);
            });
            return out.slice(0, 20).map(function (c) { var card = $.extend({}, c); card.mobui_interested = true; return card; });
        },

        // Список берём у самой Lampa (Favorite.continues: история без «просмотрено» и «брошено»).
        // Её ряд на главной — только сериалы, поэтому складываем сериалы, аниме и фильмы
        // в порядке истории. Фильм уходит из ряда, когда досмотрен до титров (doneAt)
        base: function () {
            var history = [], list = [];
            try { history = Lampa.Favorite.get({ type: 'history' }) || []; } catch (e) { return []; }

            var F = Lampa.Favorite;
            if (F && typeof F.continues === 'function') {
                var keep = {};
                ['tv', 'anime', 'movie'].forEach(function (k) {
                    try { (F.continues(k) || []).forEach(function (c) { if (c) keep[c.id] = true; }); } catch (e) { }
                });
                list = history.filter(function (c) { return c && keep[c.id]; });
            } else {
                var skip = {};
                try {
                    (F.get({ type: 'viewed' }) || []).concat(F.get({ type: 'thrown' }) || []).forEach(function (c) { if (c) skip[c.id] = true; });
                } catch (e) { }
                list = history.filter(function (c) { return c && !skip[c.id]; });
            }
            return list;
        },

        // Lampac кладёт в историю уже по нажатию на серию, даже если видео не пошло.
        // В ряд «Продолжить» — только то, что реально начали смотреть и не досмотрели
        items: function () {
            var self = this;
            return this.base().filter(function (c) {
                return c.id && (c.poster_path || c.backdrop_path) && self.progress(c) === 'active';
            }).slice(0, 20).map(function (c) {
                var card = $.extend({}, c);
                card.mobui_continue = true;
                return card;
            });
        }
    };

    /* ------------------------------------------------------------------ */
    /* Hero-карусель на главной                                            */
    /* ------------------------------------------------------------------ */

    var SLIDE_TIME = 7000;

    var Hero = {
        timer: null,
        paused: false,

        init: function () {
            var self = this;

            Lampa.Listener.follow('activity', function (e) {
                if (e.component === 'main' && e.type === 'start' && self.stale) self.rebuild(e.object);
                if (e.component === 'main' && (e.type === 'start' || e.type === 'create')) self.wait(e.object);
                if (e.component === 'main' && e.type === 'start') self.resume();
            });

            // Последний список слайдов из кэша: слайдер строится сразу при запуске, не дожидаясь
            // ответа TMDB и рядов главной. Свежий список приходит в фоне и показывается
            // при следующем заходе на главную
            var cached = this.fromCache();

            var act = Lampa.Activity.active();
            if (act && act.component === 'main') this.wait(act);

            var before = this.signature();
            this.loadSeries();
            this.loadMovies();
            // Есть кэш — слайдер уже собран из него (случайные из запаса), свежий запас TMDB
            // сохраняется и пойдёт в дело при следующем запуске. Кэша нет — ждём TMDB, как раньше
            void before;

            // Приложение на iPhone может висеть открытым днями: раз в 3 часа обновляем
            // список, а слайдер пересобираем при следующем заходе на главную
            setInterval(function () {
                var was = self.signature();
                self.loadMovies();
                self.loadSeries();
                setTimeout(function () { if (self.signature() !== was) self.stale = true; }, 15000);
            }, 3 * 3600 * 1000);
        },

        stale: false,
        CACHE: 'mobui_hero_cache',

        // Только нужные слайдеру поля TMDB — кэш маленький
        slim: function (c) {
            var keep = ['id', 'title', 'name', 'original_title', 'original_name', 'poster_path', 'backdrop_path', 'release_date',
                'first_air_date', 'vote_average', 'genre_ids', 'original_language', 'overview', 'media_type', 'source'];
            var o = {};
            keep.forEach(function (k) { if (c[k] !== undefined) o[k] = c[k]; });
            return o;
        },

        fromCache: function () {
            try {
                var c = Lampa.Storage.get(this.CACHE, '{}');
                if (typeof c === 'string') c = JSON.parse(c || '{}');
                // Не старше суток, на том же языке
                var lang = Lampa.Storage.get('language', 'ru');
                if (!c || !c.ts || Date.now() - c.ts > 24 * 3600 * 1000 || c.lang !== lang) return false;
                if (!(c.movies || []).length) return false;
                this.movies = c.movies;
                this.series = c.series || [];
                this.moviesDone = this.seriesDone = true;
                return true;
            } catch (e) { return false; }
        },

        saveCache: function () {
            if (!this.movies.length) return;
            var self = this;
            try {
                Lampa.Storage.set(this.CACHE, {
                    ts: Date.now(),
                    lang: Lampa.Storage.get('language', 'ru'),
                    movies: this.movies.map(function (c) { return self.slim(c); }),
                    series: this.series.map(function (c) { return self.slim(c); })
                });
            } catch (e) { }
        },

        signature: function () {
            return this.movies.concat(this.series).map(function (c) { return c.id; }).join(',');
        },

        rebuild: function (object) {
            this.stale = false;
            this.pickM = this.pickS = null;
            if (!object || !object.activity) return;
            $(object.activity.render()).find('.mobui-hero').remove();
        },

        movies: [],
        moviesDone: false,

        // Фильмы для слайдера берём прямо из TMDB («Сегодня в тренде»), а не из ряда на
        // странице: Lampa рисует в ряду только первые несколько карточек, и слайдер
        // получал 3 фильма. Старые фильмы из тренда не берём
        loadMovies: function () {
            var self = this;
            var minYear = new Date().getFullYear() - 1;
            try {
                Lampa.Api.sources.tmdb.get('trending/movie/day', {}, function (json) {
                    var list = (json.results || []).filter(function (c) {
                        return c.poster_path && c.backdrop_path && parseInt(cardYear(c), 10) >= minYear;
                    }).slice(0, 20).map(function (c) {
                        c.source = 'tmdb';
                        return c;
                    });
                    if (list.length) self.movies = list;
                    self.moviesDone = true;
                    self.saveCache();
                }, function () { self.moviesDone = true; });
            } catch (e) { this.moviesDone = true; }
        },

        series: [],
        seriesDone: false,

        // Новые сериалы для слайдера: вышли за последние ~4 месяца, по популярности.
        // Новости, реалити и ток-шоу не берём
        loadSeries: function () {
            var self = this;
            var d = new Date();
            var to = d.toISOString().slice(0, 10);
            d.setDate(d.getDate() - 120);
            var from = d.toISOString().slice(0, 10);

            var method = 'discover/tv?sort_by=popularity.desc&first_air_date.gte=' + from +
                '&first_air_date.lte=' + to + '&vote_count.gte=20&without_genres=10763,10764,10767';

            try {
                Lampa.Api.sources.tmdb.get(method, {}, function (json) {
                    var list = (json.results || []).filter(function (c) {
                        return c.poster_path && c.backdrop_path;
                    }).slice(0, 10).map(function (c) {
                        c.source = 'tmdb';
                        return c;
                    });
                    if (list.length) self.series = list;
                    self.seriesDone = true;
                    self.saveCache();
                }, function () { self.seriesDone = true; });
            } catch (e) { this.seriesDone = true; }
        },

        // Слайдер можно выключить в настройках — тогда главная как у Lampa, с её рядом «Сейчас смотрят»
        on: function () {
            var v = Lampa.Storage.get('mobui_hero', 'true');
            return v === true || v === 'true';
        },

        off: function (object) {
            if (!object || !object.activity) return;
            var render = $(object.activity.render());
            render.find('.mobui-hero').remove();
            render.find('.mobui-hero-source').removeClass('mobui-hero-source');
            this.restoreOrder(render.find('.scroll__body').eq(0));
        },

        // Без слайдера «Продолжить просмотр» и «Вы интересовались» возвращаются туда,
        // где их ставит Lampa: после «Сейчас смотрят» и «Рекомендуем посмотреть»
        restoreOrder: function (body) {
            if (!body.length) return;
            var cont = body.children('.mobui-own-continue').first();
            if (!cont.length) cont = body.children('.items-line.mobui-line--wide').not('.mobui-hidden-line').first();
            var il = body.children('.mobui-interested-line').first();
            var titles = ['title_now_watch', 'title_recomend_watch'].map(function (k) { return Lampa.Lang.translate(k); });
            var anchor = $();
            body.children('.items-line').each(function () {
                var tt = $(this).find('.items-line__title').eq(0).text().trim();
                if (titles.indexOf(tt) >= 0) anchor = $(this);
            });
            if (!anchor.length) return;
            var last = anchor;
            if (cont.length) { if (last.next()[0] !== cont[0]) cont.insertAfter(last); last = cont; }
            if (il.length && last.next()[0] !== il[0]) il.insertAfter(last);
        },

        // Главная может быть не на переднем плане (настройки открыты поверх) — ищем её среди всех
        mains: function () {
            var list = [];
            try { (Lampa.Activity.all() || []).forEach(function (a) { if (a && a.component === 'main') list.push(a); }); } catch (e) { }
            if (!list.length) { var act = Lampa.Activity.active(); if (act && act.component === 'main') list.push(act); }
            return list;
        },

        toggle: function () {
            var self = this;
            this.mains().forEach(function (act) {
                if (self.on()) {
                    var body = $(act.activity.render()).find('.scroll__body').eq(0);
                    // Слайдер есть в памяти — ставим его сразу, без заглушки и ожидания
                    if (!body.children('.mobui-hero').length) self.wait(act);
                }
                else self.off(act);
            });
        },

        wait: function (object) {
            var self = this;
            var tries = 0;
            if (!this.on()) { this.off(object); return; }

            var check = function () {
                if (!object || !object.activity) return;

                var render = $(object.activity.render());
                var body = render.find('.scroll__body').eq(0);
                var line = self.sourceLine(render);

                // Через ~4 с без нужного ряда — берём первый обычный ряд
                if (!line.length && tries > 80) {
                    line = render.find('.items-line').filter(function () {
                        return !Cards.isWide(this) && $(this).find('.card').length >= 3;
                    }).eq(0);
                }

                // Ждём новые сериалы (до ~2,5 с), чтобы слайдер не пересобирался потом
                var ready = (self.seriesDone && self.moviesDone) || tries > 50;

                // Свои фильмы уже есть (из кэша или TMDB) — ряд главной не нужен, строим сразу
                var own = self.movies.length >= 3;
                // Пока слайдера нет — заглушка его размера, чтобы он потом не сдвигал страницу вниз
                if (body.length && !body.children('.mobui-hero').length) { self.placeholder(body); self.keepTop(body); }
                // Ряд-источник слайдера потом прячется — прячем сразу, иначе страница подпрыгнет вверх
                var src = self.sourceLine(render);
                if (src.length) src.addClass('mobui-hero-source');

                if (ready && body.length && (own || (line.length && line.find('.card').length >= 3))) {
                    if (!body.children('.mobui-hero:not(.mobui-hero--wait)').length) self.build(body, line);
                }
                else if (tries++ < 400) setTimeout(check, 50);
                // Так и не дождались — заглушку убираем
                else {
                    body.children('.mobui-hero--wait').remove();
                    body.find('.mobui-hero-source').removeClass('mobui-hero-source');
                }
            };

            check();
        },

        // Lampa при открытии главной фокусирует первый ряд и прокручивает к нему — слайдер над ним
        // оказывался выше экрана, и к нему приходилось доскролливать. Первые секунды, пока человек
        // сам не тронул экран, держим главную в самом верху
        keepTop: function (body) {
            var sc = scrollerOf(body[0]) || body.closest('.scroll')[0];
            if (!sc) return;
            sc.mobuiHeroTop = Date.now() + 8000;
            if (!sc.mobuiHeroBound) {
                sc.mobuiHeroBound = true;
                var off = function () { sc.mobuiHeroTop = 0; };
                sc.addEventListener('touchstart', off, { passive: true });
                sc.addEventListener('wheel', off, { passive: true });
                sc.addEventListener('mousedown', off, { passive: true });
                sc.addEventListener('scroll', function () {
                    if (Date.now() < (sc.mobuiHeroTop || 0) && sc.scrollTop > 0) MainScroll.set(sc, 0);
                }, { passive: true });
            }
            var top = function () { if (Date.now() < (sc.mobuiHeroTop || 0) && sc.scrollTop > 0) MainScroll.set(sc, 0); };
            top();
            [100, 400, 1000, 2000, 4000].forEach(function (ms) { setTimeout(top, ms); });
        },

        placeholder: function (body) {
            // Скелетон того же размера и раскладки, что слайдер: постер, «Смотреть», закладка, точки
            body.prepend('<div class="mobui-hero mobui-hero--wait"><div class="mobui-hero__track"><div class="mobui-hero__slide">' +
                '<div class="mobui-hero__poster mobui-skel__b">' +
                    '<div class="mobui-hero__bottom"><span class="mobui-skel__b mobui-hero-skel__watch"></span><span class="mobui-skel__b mobui-hero-skel__book"></span></div>' +
                '</div></div></div>' +
                '<div class="mobui-hero__pager"><div class="mobui-hero__dots"><span class="mobui-hero__dot active"></span></div>' +
                '<div class="mobui-hero__pause">' + icon('pause') + '</div></div></div>');
        },

        // Источник слайдера — новинки: ряд «Сейчас смотрят» (в кино/цифре сейчас),
        // если его нет — «Сегодня в тренде». Рекомендации и прочие ряды не берём
        sourceLine: function (render) {
            var lines = render.find('.items-line').filter(function () {
                return !Cards.isWide(this) && $(this).find('.card').length >= 3;
            });

            var titles = ['title_now_watch', 'title_trend_day', 'title_trend_week'].map(function (k) { return Lampa.Lang.translate(k); });

            for (var i = 0; i < titles.length; i++) {
                var found = lines.filter(function () {
                    return $(this).find('.items-line__title').eq(0).text().trim() === titles[i];
                }).eq(0);

                if (found.length) return found;
            }

            // Пока нужный ряд не загрузился — ждём (Lampa подгружает ряды по очереди)
            return $();
        },

        collect: function (line) {
            var items = [];

            var minYear = new Date().getFullYear() - 1;
            var all = [];

            line.find('.card').each(function () {
                var d = this.card_data;
                if (d && d.poster_path && !all.find(function (i) { return i.id === d.id; })) all.push(d);
            });

            // Только свежие релизы; если таких мало — берём ряд как есть
            var fresh = all.filter(function (d) { return parseInt(cardYear(d), 10) >= minYear; });

            // Запас — до 20 фильмов в тренде и 10 новых сериалов; на запуск берём случайные 6 и 4,
            // чтобы слайдер менялся, а не стоял днями с одними и теми же премьерами.
            // Выбор держим до следующего запуска (и после пересборки по свежему запасу)
            var sample = function (list, n) {
                var a = list.slice();
                for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; }
                return a.slice(0, n);
            };
            if (this.movies.length >= 3 && !this.pickM) this.pickM = sample(this.movies, 6);
            if (this.series.length && !this.pickS) this.pickS = sample(this.series, 4);
            var movies = this.pickM || (fresh.length >= 3 ? fresh : all);

            // Чередуем: фильм, фильм, сериал… — всего до 8 слайдов
            var series = (this.pickS || []).filter(function (c) {
                return !movies.find(function (m) { return m.id === c.id; });
            });
            var m = 0, t = 0;
            while (items.length < 8 && (m < movies.length || t < series.length)) {
                if (m < movies.length) items.push(movies[m++]);
                if (items.length < 8 && m < movies.length) items.push(movies[m++]);
                if (items.length < 8 && t < series.length) items.push(series[t++]);
            }

            return items;
        },

        build: function (body, line) {
            var self = this;
            var items = this.collect(line);

            // Слайдер не из чего собрать — убираем заглушку и возвращаем ряд
            if (!items.length) {
                body.children('.mobui-hero--wait').remove();
                body.find('.mobui-hero-source').removeClass('mobui-hero-source');
                return;
            }

            var hero = $('<div class="mobui-hero"><div class="mobui-hero__track"></div><div class="mobui-hero__pager"><div class="mobui-hero__dots"></div><div class="mobui-hero__pause">' + icon('pause') + icon('play-16') + '</div></div></div>');
            var track = hero.find('.mobui-hero__track');
            var dots = hero.find('.mobui-hero__dots');

            items.forEach(function (card, i) {
                var slide = $(
                    '<div class="mobui-hero__slide">' +
                        '<div class="mobui-hero__poster">' +
                            '<div class="mobui-hero__shadow"></div>' +
                            '<img src="' + esc(tmdbImg(card.poster_path, 'w500')) + '" />' +
                            '<div class="mobui-hero__badges">' + badge(isSeries(card) ? t('series') : t('movie'), 'mobui-badge--big') + (cardQuality(card) ? badge(cardQuality(card), 'mobui-badge--big') : '') + '</div>' +
                            '<div class="mobui-hero__rating">' + rating(cardVote(card), true) + '</div>' +
                            '<div class="mobui-hero__bottom">' +
                                '<div class="mobui-btn mobui-btn--white mobui-hero__watch">' + icon('play') + '<span>' + esc(t('watch')) + '</span></div>' +
                                '<div class="mobui-hero__actions">' +
                                    '<div class="mobui-hero__book">' + icon('bookmark-16') + '</div>' +
                                '</div>' +
                            '</div>' +
                        '</div>' +
                    '</div>'
                );

                onTap(slide.find('.mobui-hero__watch'), function () { watchOnline(card); });
                onTap(slide.find('.mobui-hero__poster img'), function () { openCard(card); });
                onTap(slide.find('.mobui-hero__book'), function () {
                    try { Lampa.Favorite.toggle('book', card); } catch (e) { }
                    self.state(slide, card);
                    var on = false;
                    try { on = !!(Lampa.Favorite.check(card) || {}).book; } catch (e) { }
                    Toast.show(t(on ? 'fav_added' : 'fav_removed'), 'bookmark-16');
                });

                self.state(slide, card);

                if (!cardQuality(card)) {
                    slide[0].mobui_qkey = Quality.key(card);
                    slide[0].mobui_qapply = function (quality) {
                        var b = slide.find('.mobui-hero__badges');
                        var e = b.find('.mobui-badge--q');
                        if (e.length) e.text(quality);
                        else b.append(badge(quality, 'mobui-badge--big mobui-badge--q'));
                    };
                    Quality.get(card, slide[0].mobui_qapply, true);
                }

                track.append(slide);
                dots.append('<div class="mobui-hero__dot' + (i === 0 ? ' active' : '') + '"></div>');
            });

            onTap(hero.find('.mobui-hero__pause'), function () {
                self.paused = !self.paused;
                hero.toggleClass('paused', self.paused);
                self.schedule(hero);
            });

            dots.on('click', '.mobui-hero__dot', function () {
                self.go(hero, $(this).index());
            });

            this.bindSwipe(hero, track);

            hero.data('items', items);
            hero.data('index', 0);
            // Встаём на место заглушки того же размера — страница не прыгает
            var hold = body.children('.mobui-hero--wait');
            if (hold.length) hold.first().replaceWith(hero);
            else { body.prepend(hero); this.keepTop(body); }

            // Первый ряд целиком показан в карусели — прячем его, как в макете
            line.addClass('mobui-hero-source');

            // «Продолжить просмотр» — сразу под каруселью, как в макете
            Cards.moveWide(body);

            this.select(hero, 0, items);
            this.schedule(hero);
        },

        /* Свайп без вложенной прокрутки: трек двигается transform'ом.
           Вложенный scroll-snap в iOS давал мигание старой отрисовки страницы */
        bindSwipe: function (hero, track) {
            var self = this;
            var el = track[0];
            var sx = 0, sy = 0, dx = 0, mode = '', width = 0;

            el.addEventListener('touchstart', function (e) {
                var t = e.touches[0];
                sx = t.clientX; sy = t.clientY; dx = 0; mode = '';
                width = el.clientWidth || 1;
                clearTimeout(self.timer);
                hero.addClass('holding');
            }, { passive: true });

            el.addEventListener('touchmove', function (e) {
                var t = e.touches[0];
                var mx = t.clientX - sx;
                var my = t.clientY - sy;

                if (!mode) {
                    if (Math.abs(mx) < 6 && Math.abs(my) < 6) return;
                    mode = Math.abs(mx) > Math.abs(my) ? 'x' : 'y';
                    if (mode === 'x') track.addClass('dragging');
                }

                if (mode !== 'x') return;

                e.preventDefault();
                dx = mx;

                var index = hero.data('index') || 0;
                var count = track.children().length;
                if ((index === 0 && dx > 0) || (index === count - 1 && dx < 0)) dx = dx / 3;

                self.position(track, index, dx);
            }, { passive: false });

            var end = function () {
                track.removeClass('dragging');

                if (mode === 'x') {
                    hero.data('swiped', Date.now());

                    var index = hero.data('index') || 0;
                    var count = track.children().length;

                    if (dx < -width * 0.18 && index < count - 1) index++;
                    else if (dx > width * 0.18 && index > 0) index--;

                    self.go(hero, index);
                }
                else self.schedule(hero);

                mode = '';
                dx = 0;
            };

            el.addEventListener('touchend', end);
            el.addEventListener('touchcancel', end);

            // Тап сразу после свайпа не должен открывать карточку
            el.addEventListener('click', function (e) {
                if (Date.now() - (hero.data('swiped') || 0) < 350) {
                    e.preventDefault();
                    e.stopPropagation();
                }
            }, true);
        },

        position: function (track, index, dx) {
            track.css('transform', 'translate3d(calc(' + (-index * 100) + '% + ' + (dx || 0) + 'px), 0, 0)');
        },

        state: function (slide, card) {
            var st = {};
            try { st = Lampa.Favorite.check(card) || {}; } catch (e) { }
            slide.find('.mobui-hero__book').toggleClass('on', !!st.book);
        },

        select: function (hero, index, items) {
            hero.find('.mobui-hero__dot').removeClass('active').eq(index).addClass('active');
            hero.data('index', index);

            var card = items[index];
            hero.data('bg', card ? tmdbImg(card.poster_path, 'w500') : '');

            // Фон за слайдером меняем только на главной: на странице фильма и в других
            // разделах слайдер продолжает жить в фоне, но фон страницы не трогает
            var act = Lampa.Activity.active();
            if (card && act && act.component === 'main') Bg.set(hero.data('bg'));
        },

        go: function (hero, index) {
            var track = hero.find('.mobui-hero__track');
            var count = track.children().length;
            if (!count) return;

            index = Math.max(0, Math.min(count - 1, index));

            this.position(track, index, 0);
            this.select(hero, index, hero.data('items') || []);
            this.schedule(hero);
        },

        schedule: function (hero) {
            var self = this;
            clearTimeout(this.timer);

            // Заполнение активной точки идёт столько же, сколько показывается слайд
            var dots = hero.find('.mobui-hero__dot').removeClass('run');
            hero.removeClass('holding');

            if (this.paused) return;

            var active = dots.filter('.active');
            if (active.length) {
                void active[0].offsetWidth;
                active.addClass('run');
            }

            this.timer = setTimeout(function () {
                if (!document.body.contains(hero[0])) return;

                if ($('body').hasClass('mobui-drawer-open') || $('body').hasClass('search--open') || $('body').hasClass('settings--open') || !hero.is(':visible')) {
                    return self.schedule(hero);
                }

                var count = hero.find('.mobui-hero__slide').length;
                var next = ((hero.data('index') || 0) + 1) % count;
                self.go(hero, next);
            }, SLIDE_TIME);
        },

        resume: function () {
            var hero = $('.activity--active .mobui-hero:not(.mobui-hero--wait)');
            if (hero.length) {
                hero.find('.mobui-hero__slide').each(function (i) {
                    var items = hero.data('items') || [];
                    if (items[i]) Hero.state($(this), items[i]);
                });
                this.select(hero, hero.data('index') || 0, hero.data('items') || []);
                this.schedule(hero);
            }
        }
    };

    /* ------------------------------------------------------------------ */
    /* Настройки                                                           */
    /* ------------------------------------------------------------------ */

    var SETTINGS_ICONS = {
        account: 's-sync', interface: 's-interface', content_rows: 's-channels', player: 's-player',
        parser: 's-parser', server: 's-torrserver', tmdb: 's-tmdb', plugins: 's-extensions',
        parental_control: 's-parental', data: 's-cache', backup: 's-cache', remote_configuration: 's-remote', more: 's-other', mobui: 's-fluidity'
    };

    var SETTINGS_CORE = ['account', 'interface', 'content_rows', 'player', 'parser', 'server', 'tmdb', 'plugins', 'parental_control', 'data', 'backup', 'remote_configuration', 'more', 'lampac', 'appletv'];

    var SETTINGS_BY_NAME = [
        [/uafresh/i, 's-uafresh'],
        [/nova/i, 's-novaplus'],
        [/к[еэ]ш|cache|кеш/i, 's-cache'],
        [/удал[её]нн|віддален|remote/i, 's-remote'],
        [/плагин|плагін|plugin/i, 's-plugins']
    ];

    var Settings = {
        init: function () {
            var self = this;

            // Lampa на узком экране закрывает настройки быстрым свайпом вниз (там это шторка снизу).
            // У нас панель справа: ловим этот жест (класс animate-down) и не даём закрыть панель
            var settingsEl = document.querySelector('.settings');
            var blockBack = 0;

            if (settingsEl && window.MutationObserver) {
                new MutationObserver(function () {
                    if (settingsEl.classList.contains('animate-down')) {
                        settingsEl.classList.remove('animate-down');
                        blockBack = Date.now() + 500;
                    }
                }).observe(settingsEl, { attributes: true, attributeFilter: ['class'] });

                var back = Lampa.Controller.back;
                Lampa.Controller.back = function () {
                    if (Date.now() < blockBack && document.body.classList.contains('settings--open')) {
                        blockBack = 0;
                        return;
                    }
                    return back.apply(this, arguments);
                };
            }

            Lampa.Settings.listener.follow('open', function (e) {
                if (e.name === 'mobui' && e.body) $(e.body).addClass('mobui-settings-own');
                // варианты «Смотреть» — кнопки, которые сейчас добавляют в карточку установленные плагины
                if (e.name === 'mobui') {
                    try {
                        var probe = CardActions.collect({ id: 0, title: '', original_title: '', name: '', source: 'tmdb' });
                        var saved = {};
                        probe.forEach(function (b) { if (b.key !== 'trailers' && b.label) saved[b.key] = b.label; });
                        var old = Lampa.Storage.get(CardActions.KEY, '{}') || {};
                        if (typeof old === 'string') { try { old = JSON.parse(old); } catch (x) { old = {}; } }
                        Lampa.Storage.set(CardActions.KEY, $.extend(old, saved));
                        CardActions.fill();
                    } catch (x) { }
                }
                if (e.name === 'main') setTimeout(function () { self.decorate(e.body || $('.settings__body')); }, 0);
            });

            Lampa.SettingsApi.addComponent({
                component: 'mobui',
                name: 'Fluidity',
                icon: icon('s-fluidity')
            });

            var add = function (o) { o.component = 'mobui'; Lampa.SettingsApi.addParam(o); };
            var title = function (name, text) { add({ param: { name: name, type: 'title' }, field: { name: text } }); };
            var on = function (v) { return v === true || v === 'true'; };

            add({
                param: { name: 'mobui_profile_name', type: 'input', values: '', default: '', placeholder: 'Lampa' },
                field: { name: t('profile_name'), description: t('profile_name_descr') },
                onChange: function () { Header.updateProfile(); }
            });

            // ---- Главная ----
            title('mobui_t_home', t('s_home'));
            CardActions.fill && setTimeout(function () { CardActions.fill(); }, 0);
            add({
                param: { name: 'mobui_watch', type: 'select', values: (CardActions.values = { online: t('w_online'), torrents: t('w_torrents') }), default: 'online' },
                field: { name: t('watch_act'), description: t('watch_act_descr') }
            });
            add({
                param: { name: 'mobui_hero', type: 'trigger', default: true },
                field: { name: t('hero'), description: t('hero_descr') },
                onChange: function () { Hero.toggle(); }
            });
            add({
                param: { name: 'mobui_tap', type: 'select', values: { watch: t('tap_watch'), card: t('tap_card') }, default: 'watch' },
                field: { name: t('tap'), description: t('tap_descr') }
            });
            add({
                param: { name: 'mobui_quality', type: 'trigger', default: true },
                field: { name: t('quality'), description: t('quality_descr') }
            });

            // ---- Онлайн ----
            title('mobui_t_online', t('s_online'));
            add({
                param: { name: 'mobui_online_cover', type: 'select', values: { cover: t('oc_cover'), full: t('oc_full'), trailer: t('oc_trailer') }, default: coverMode() },
                field: { name: t('oc'), description: t('oc_descr') }
            });
            add({
                param: { name: 'mobui_trailer_lang', type: 'select', values: { auto: t('tl_auto'), ru: 'Русский', uk: 'Українська', en: 'English' }, default: 'auto' },
                field: { name: t('tl'), description: t('tl_descr') }
            });
            add({
                param: { name: 'mobui_rates_btn', type: 'button' },
                field: { name: t('rates'), description: t('rates_descr') },
                onRender: function (item) {
                    try { item.find('.settings-param__descr').text(Ratings.names()); } catch (e) { }
                },
                onChange: function () {
                    Ratings.pick(function () {
                        $('.settings-param[data-name="mobui_rates_btn"] .settings-param__descr').text(Ratings.names());
                    });
                }
            });

            // ---- Для тестов (внизу) ----
            // Токен Alloha и ключи OMDb/Кинопоиска убраны из настроек: публичные токены вшиты,
            // рейтинги берутся из Trakt и Alloha. Ранее введённые значения по-прежнему используются.
            // «Сплошной фон» и «Прозрачный фон» были для отладки статус-бара iOS — больше не нужны
            title('mobui_t_tests', t('s_tests'));
            add({
                param: { name: 'mobui_translucent', type: 'trigger', default: false },
                field: { name: t('translucent'), description: t('translucent_descr') }
            });
            add({
                param: { name: 'mobui_demo_profiles', type: 'trigger', default: false },
                field: { name: t('demo_prof'), description: t('demo_prof_descr') },
                onChange: function (v) { Profiles.demo(on(v)); }
            });
            add({
                param: { name: 'mobui_diag', type: 'trigger', default: false },
                field: { name: t('diag'), description: t('diag_descr') },
                onChange: function (v) { Diag.toggle(on(v)); }
            });
            // Версия плагина — последней строкой, чтобы было видно, что обновление подтянулось
            title('mobui_t_version', 'Fluidity ' + VERSION);
            try { Lampa.Storage.set('mobui_testfill', false); Lampa.Storage.set('mobui_testclear', false); } catch (e) { }
        },

        decorate: function (body) {
            body = $(body);

            var folders = body.find('.settings-folder');
            if (!folders.length) return;

            var parent = folders.eq(0).parent();
            var plugins = [];

            folders.each(function () {
                var folder = $(this);
                var comp = folder.data('component') + '';
                var name = folder.find('.settings-folder__name').text();
                var ico = SETTINGS_ICONS[comp];

                if (!ico) {
                    for (var i = 0; i < SETTINGS_BY_NAME.length; i++) {
                        if (SETTINGS_BY_NAME[i][0].test(name) || SETTINGS_BY_NAME[i][0].test(comp)) { ico = SETTINGS_BY_NAME[i][1]; break; }
                    }
                }

                if (ico && !folder.data('mobui')) folder.find('.settings-folder__icon').html(icon(ico));

                if (!folder.find('.mobui-chevron').length) folder.append('<span class="mobui-chevron">' + icon('s-chevron') + '</span>');

                folder.data('mobui', true);

                if (SETTINGS_CORE.indexOf(comp) < 0) plugins.push(folder);
            });

            parent.find('.mobui-settings-divider').remove();

            // Плагины — после разделителя, «Fluidity» среди них первым
            plugins.sort(function (a, b) { return (b.attr('data-component') === 'mobui') - (a.attr('data-component') === 'mobui'); });
            if (plugins.length) {
                parent.append('<div class="mobui-divider mobui-settings-divider"></div>');
                plugins.forEach(function (f) { parent.append(f); });
            }
        }
    };

    /* ------------------------------------------------------------------ */
    /* Поиск                                                               */
    /* ------------------------------------------------------------------ */

    var Search = {
        init: function () {
            var self = this;

            if (window.MutationObserver) {
                new MutationObserver(function () { self.decorate(); }).observe($('.main-search')[0] || document.body, { childList: true, subtree: true });
            }
        },

        decorate: function () {
            var root = $('.main-search');
            if (!root.length) return;

            var input = root.find('.simple-keyboard-input');

            if (input.length && !input.data('mobui')) {
                input.data('mobui', true);
                input.attr('placeholder', t('search_placeholder'));

                var wrap = $('<div class="mobui-search-field"><div class="mobui-search-field__icon">' + icon('search-20') + '</div><div class="mobui-search-field__clear">' + icon('clear') + '</div></div>');
                input.before(wrap);
                wrap.find('.mobui-search-field__icon').after(input);

                var clear = wrap.find('.mobui-search-field__clear');
                var sync = function () { wrap.toggleClass('filled', !!input.val()); };

                input.on('input keyup change', sync);
                sync();

                onTap(clear, function () {
                    var el = input[0];
                    el.value = '';
                    ['input', 'keyup', 'change'].forEach(function (type) {
                        var ev;
                        try { ev = new Event(type, { bubbles: true }); }
                        catch (err) { ev = document.createEvent('Event'); ev.initEvent(type, true, true); }
                        el.dispatchEvent(ev);
                    });
                    sync();
                    el.focus();
                });
            }

            root.find('.search-history-key').each(function () {
                var key = $(this);
                if (!key.find('.mobui-clock').length) key.children().eq(0).prepend('<span class="mobui-clock">' + icon('clock') + '</span>');
            });

            root.find('.search-source__count').each(function () {
                var c = $(this);
                c.toggleClass('mobui-empty', !c.text().trim() || c.text().trim() === '0');
            });
        }
    };

    // Ряд актёра на главной: вместо заголовка с именем — плашка из макета
    // (фото, имя, роли, шеврон). Нажатие открывает страницу актёра
    var PersonRow = {
        cache: {},

        init: function () {
            var self = this;
            Lampa.Listener.follow('line', function (e) {
                if (e.type !== 'create' || !e.data || !e.line) return;
                if (!e.data.icon_img || e.data.icon_svg) return;
                if (String(e.data.icon_img).indexOf('w90_and_h90_face') < 0) return;
                self.build(e.line, e.data);
            });
        },

        build: function (line, data) {
            var self = this;
            var html = line.html || (line.render && line.render());
            var head = $(html).find('.items-line__head').eq(0);
            if (!head.length) return;

            var photo = String(data.icon_img).replace('w90_and_h90_face', 'w185');
            var el = $(
                '<div class="mobui-person selector">' +
                    '<div class="mobui-person__photo"><img alt=""></div>' +
                    '<div class="mobui-person__body">' +
                        '<div class="mobui-person__name"></div>' +
                        '<div class="mobui-person__roles mobui-meta"></div>' +
                    '</div>' +
                    '<div class="mobui-person__go">' + icon('chevron-right') + '</div>' +
                '</div>'
            );
            el.find('.mobui-person__name').text(data.title || '');
            el.find('img').attr('src', photo).on('error', function () { this.src = data.icon_img; });

            head.addClass('mobui-person-head').empty().append(el);

            this.info(data.title, function (info) {
                if (!info) return;
                el.data('id', info.id);
                el.find('.mobui-person__roles').html(metaLine(info.roles));
            });

            onTap(el, function () {
                var id = el.data('id');
                if (!id) return;
                Lampa.Activity.push({ url: '', title: data.title, component: 'actor', id: id, source: 'tmdb' });
            });
        },

        // Роли: основная профессия (с учётом пола) и ещё до двух из работ за кадром
        info: function (name, done) {
            if (!name) return done(null);
            if (this.cache[name]) return done(this.cache[name]);

            var self = this;
            var tmdb = Lampa.Api.sources.tmdb;

            tmdb.get('search/person?query=' + encodeURIComponent(name), {}, function (json) {
                var p = (json.results || []).filter(function (r) { return r.name === name; })[0] || (json.results || [])[0];
                if (!p) return done(null);

                var role = function (dep) {
                    if (dep === 'Acting') return t(p.gender === 1 ? 'role_actress' : 'role_actor');
                    var map = { Directing: 'role_director', Production: 'role_producer', Writing: 'role_writer' };
                    return map[dep] ? t(map[dep]) : '';
                };

                tmdb.get('person/' + p.id + '/combined_credits', {}, function (cr) {
                    var count = {};
                    (cr.crew || []).forEach(function (c) { if (c.department) count[c.department] = (count[c.department] || 0) + 1; });
                    var deps = Object.keys(count).sort(function (a, b) { return count[b] - count[a]; });

                    var roles = [role(p.known_for_department || 'Acting')];
                    deps.forEach(function (d) {
                        var r = role(d);
                        if (r && roles.indexOf(r) < 0 && roles.length < 3) roles.push(r);
                    });

                    var info = { id: p.id, roles: roles.filter(Boolean) };
                    self.cache[name] = info;
                    done(info);
                }, function () {
                    var info = { id: p.id, roles: [role(p.known_for_department || 'Acting')].filter(Boolean) };
                    self.cache[name] = info;
                    done(info);
                });
            }, function () { done(null); });
        }
    };

    /* ------------------------------------------------------------------ */
    /* Онлайн (страница Lampac): структура из макетов, стили — наши        */
    /* ------------------------------------------------------------------ */

    // Плашка над табами: уведомления ленты, «Добавлено в закладки» и т. п.
    var Toast = {
        el: null,
        timer: null,
        tap: null,
        show: function (text, ic, tap, ms) {
            var self = this;
            if (!this.el || !document.body.contains(this.el[0])) {
                this.el = $('<div class="mobui-toast selector"><i class="mobui-toast__icon"></i><div class="mobui-toast__text"></div></div>');
                $('body').append(this.el);
                onTap(this.el, function () {
                    self.el.removeClass('show');
                    if (self.tap) self.tap();
                });
            }
            this.tap = tap || null;
            this.el.find('.mobui-toast__icon').html(icon(ic || 'bell')).toggleClass('mobui-toast__icon--sm', !!ic && ic !== 'bell');
            this.el.find('.mobui-toast__text').text(text);
            this.el.addClass('show');
            clearTimeout(this.timer);
            this.timer = setTimeout(function () { self.el.removeClass('show'); }, ms || 3000);
        }
    };

    // Alloha: качество, рейтинги Кинопоиска и IMDb. Токены публичные — работают у всех без
    // настройки; свой токен из настроек (если введён) идёт первым
    var Alloha = {
        URL: 'https://apbugall.org',
        TOKENS: ['7fda2b04f6ae5e0e228bda812b0dee', '9fd297e16a44f35a4dfdabacb309fb', '952c0171d022d032a13d1a5c7a99fa'],
        mem: {},
        wait: {},

        tokens: function () {
            var own = (Lampa.Storage.get('mobui_alloha_token', '') + '').trim();
            var list = this.TOKENS.slice();
            // разные пользователи начинают с разных токенов, чтобы не упираться в лимит одного
            var shift = Math.floor(Math.random() * list.length);
            list = list.slice(shift).concat(list.slice(0, shift));
            return own ? [own].concat(list) : list;
        },

        // done(data | null): data — объект фильма/сериала из Alloha
        get: function (card, done) {
            if (!card || !card.id) return done(null);
            var key = (isSeries(card) ? 'tv' : 'movie') + card.id;
            if (key in this.mem) return done(this.mem[key]);
            if (this.wait[key]) return this.wait[key].push(done);
            this.wait[key] = [done];

            var self = this;
            var cats = isSeries(card) ? ['serial', 'tv-show', 'anime-serial'] : ['movie', 'anime'];
            var tokens = this.tokens();
            var finish = function (data) {
                self.mem[key] = data;
                var list = self.wait[key] || [];
                delete self.wait[key];
                list.forEach(function (fn) { try { fn(data); } catch (e) { } });
            };

            var ask = function (ci, ti) {
                if (ci >= cats.length) return finish(null);
                if (ti >= tokens.length) return finish(null);
                var xhr = new XMLHttpRequest();
                xhr.open('GET', self.URL + '/v2/movies/tmdb/' + card.id + '?category=' + cats[ci], true);
                xhr.timeout = 10000;
                xhr.setRequestHeader('Authorization', 'Bearer ' + tokens[ti]);
                xhr.setRequestHeader('Accept', 'application/json');
                xhr.onload = function () {
                    if (xhr.status === 404) return ask(ci + 1, ti);
                    if (xhr.status === 401 || xhr.status === 403 || xhr.status === 429) return ask(ci, ti + 1);
                    if (xhr.status !== 200) return finish(null);
                    try {
                        var json = JSON.parse(xhr.responseText);
                        if (json && json.data) finish(json.data);
                        else ask(ci + 1, ti);
                    } catch (e) { finish(null); }
                };
                xhr.onerror = xhr.ontimeout = function () { ask(ci, ti + 1); };
                xhr.send();
            };
            ask(0, 0);
        },

        reset: function () { this.mem = {}; }
    };

    // Страница онлайна остаётся родной страницей Lampac: источники, озвучки, сезоны,
    // запуск серий — всё его. Мы только перестраиваем вид: сверху обложка (кадр +
    // логотип или трейлер), название, рейтинги, описание, ряд выбора источника,
    // сортировки и вида, выбор сезона и озвучки, а серии — сеткой или списком.
    // Рейтинги IMDb, Rotten Tomatoes и Кинопоиска. Сервер не трогаем: OMDb и неофициальный
    // API Кинопоиска отвечают браузеру напрямую, ключи пользователь вводит в настройках.
    // ID для них даёт TMDB (imdb_id) и сам Lampac (kinopoisk_id приходит в object.movie)
    var Ratings = {
        KEY: 'mobui_ratings_v3',
        // Все рейтинги, которые умеем показывать, в постоянном порядке
        LIST: [
            { id: 'imdb', name: 'IMDb', label: 'IMDb' },
            { id: 'rt', name: 'Rotten Tomatoes', label: 'RottenTomatoes' },
            { id: 'rtu', name: 'rate_rtu', label: 'RT Audience' },
            { id: 'kp', name: 'rate_kp', label: 'KinoPoisk' },
            { id: 'mc', name: 'Metacritic', label: 'Metacritic' },
            { id: 'trakt', name: 'Trakt', label: 'Trakt' },
            { id: 'lb', name: 'Letterboxd', label: 'Letterboxd' },
            { id: 'tmdb', name: 'TMDB', label: 'TMDB' }
        ],

        // По умолчанию: для русского интерфейса — с Кинопоиском, иначе — с Metacritic
        chosen: function () {
            var v = Lampa.Storage.get('mobui_rates', '');
            if (typeof v === 'string' && v) { try { v = JSON.parse(v); } catch (e) { v = null; } }
            if (Array.isArray(v) && v.length) return v.slice(0, 4);
            return Lampa.Storage.get('language', 'ru') === 'ru' ? ['imdb', 'rt', 'kp'] : ['imdb', 'rt', 'mc'];
        },

        // Выбор в настройках: список с флажками, не больше 4
        pick: function (onDone) {
            var self = this;
            var sel = this.chosen();
            var items = this.LIST.map(function (r) {
                return { title: r.name.indexOf('rate_') === 0 ? t(r.name) : r.name, id: r.id, checkbox: true, checked: sel.indexOf(r.id) >= 0 };
            });
            Lampa.Select.show({
                title: t('rates'),
                items: items,
                onCheck: function (item, el) {
                    var on = items.filter(function (x) { return x.checked; });
                    if (on.length > 4) {
                        item.checked = false;
                        $(el).toggleClass('selectbox-item--checked', false);
                        Toast.show(t('rates_max'), 'star-16');
                        return;
                    }
                    Lampa.Storage.set('mobui_rates', JSON.stringify(on.map(function (x) { return x.id; })));
                    if (onDone) onDone();
                },
                onBack: function () { Lampa.Controller.toggle('settings_component'); }
            });
        },

        names: function () {
            var map = {};
            this.LIST.forEach(function (r) { map[r.id] = r.name.indexOf('rate_') === 0 ? t(r.name) : r.name; });
            return this.chosen().map(function (id) { return map[id]; }).filter(Boolean).join(', ');
        },
        // Client ID приложения Fluidity на Trakt: публичный, только чтение открытых данных
        TRAKT: 'fcTnU0EXkWqmmjnXZ2cZfr1W7el-7ygFJBK_hKhKJKU',
        TTL: 3 * 24 * 3600 * 1000,

        cache: function () {
            try { return JSON.parse(localStorage.getItem(this.KEY) || '{}') || {}; } catch (e) { return {}; }
        },

        save: function (id, data) {
            var c = this.cache();
            c[id] = { t: Date.now(), d: data };
            var keys = Object.keys(c);
            if (keys.length > 300) keys.sort(function (a, b) { return c[a].t - c[b].t; }).slice(0, keys.length - 300).forEach(function (k) { delete c[k]; });
            try { localStorage.setItem(this.KEY, JSON.stringify(c)); } catch (e) { }
        },

        get: function (movie, details, done) {
            var self = this;
            var imdb = movie.imdb_id || (details.external_ids || {}).imdb_id || details.imdb_id || '';
            var omdb = (Lampa.Storage.get('mobui_omdb_key', '') + '').trim();
            var kpKey = (Lampa.Storage.get('mobui_kp_key', '') + '').trim();
            var id = (isSeries(movie) ? 'tv' : 'movie') + movie.id;
            var hit = this.cache()[id];
            var out = hit && Date.now() - hit.t < this.TTL ? $.extend({}, hit.d) : {};
            if (out.imdb || out.rt || out.kp) done(out);

            // Показываем каждый рейтинг, как только он пришёл, а не ждём самого медленного источника
            var pending = 0;
            var finish = function () {
                if (--pending > 0) { if (out.imdb || out.rt || out.kp || out.trakt) done(out); return; }
                self.save(id, out);
                done(out);
            };

            // Trakt — без ключей у пользователя: IMDb, Rotten Tomatoes, Metacritic, Trakt
            if (!out.tr) {
                pending++;
                var kind = isSeries(movie) ? 'shows' : 'movies';
                var hdr = { 'Content-Type': 'application/json', 'trakt-api-version': '2', 'trakt-api-key': self.TRAKT };
                var ratingsOf = function (id) {
                    $.ajax({ url: 'https://api.trakt.tv/' + kind + '/' + encodeURIComponent(id) + '/ratings?extended=all', headers: hdr, dataType: 'json', timeout: 10000 })
                        .done(function (j) {
                            if (!j) return;
                            out.tr = 1;
                            var n = function (o, f) { var v = o && parseFloat(o[f || 'rating']); return isNaN(v) ? 0 : v; };
                            if (n(j.imdb)) out.imdb = n(j.imdb);
                            if (n(j.rotten_tomatoes)) out.rt = Math.round(n(j.rotten_tomatoes));
                            if (n(j.metascore)) out.mc = Math.round(n(j.metascore));
                            if (n(j.trakt)) out.trakt = n(j.trakt);
                            if (n(j.rotten_tomatoes, 'user_rating')) out.rtu = Math.round(n(j.rotten_tomatoes, 'user_rating'));
                            if (n(j.letterboxd)) out.lb = n(j.letterboxd);
                        }).always(finish);
                };
                if (imdb) ratingsOf(imdb);
                else {
                    $.ajax({ url: 'https://api.trakt.tv/search/tmdb/' + movie.id + '?type=' + (isSeries(movie) ? 'show' : 'movie'), headers: hdr, dataType: 'json', timeout: 10000 })
                        .done(function (list) {
                            var it = list && list[0] && (list[0].show || list[0].movie);
                            if (it && it.ids && it.ids.trakt) ratingsOf(it.ids.trakt);
                            else finish();
                        }).fail(function () { finish(); });
                }
            }

            // Alloha — без ключей: Кинопоиск и IMDb
            if (!out.al) {
                pending++;
                Alloha.get(movie, function (data) {
                    var r = data && data.rating;
                    if (r) {
                        out.al = 1;
                        if (parseFloat(r.kp)) out.kp = out.kp || parseFloat(r.kp);
                        if (parseFloat(r.imdb)) out.imdb = out.imdb || parseFloat(r.imdb);
                    }
                    finish();
                });
            }

            if (omdb && imdb && !out.omdb) {
                pending++;
                $.ajax({ url: 'https://www.omdbapi.com/?i=' + encodeURIComponent(imdb) + '&apikey=' + encodeURIComponent(omdb), dataType: 'json', timeout: 10000 })
                    .done(function (j) {
                        if (j && j.Response !== 'False') {
                            out.omdb = 1;
                            var v = parseFloat(j.imdbRating);
                            if (v) out.imdb = v;
                            (j.Ratings || []).forEach(function (x) {
                                if (x.Source === 'Rotten Tomatoes') out.rt = parseInt(x.Value, 10) || 0;
                            });
                        }
                    }).always(finish);
            }

            // kinopoisk_id Lampac дописывает в карточку чуть позже — подождём его
            var tries = 0;
            var kp = function () {
                var kid = movie.kinopoisk_id;
                if (!kid) {
                    if (++tries < 10) return setTimeout(kp, 1000);
                    return finish();
                }
                $.ajax({ url: 'https://kinopoiskapiunofficial.tech/api/v2.2/films/' + encodeURIComponent(kid), headers: { 'X-API-KEY': kpKey }, dataType: 'json', timeout: 10000 })
                    .done(function (j) {
                        if (!j) return;
                        out.kpd = 1;
                        if (j.ratingKinopoisk) out.kp = parseFloat(j.ratingKinopoisk);
                        if (j.ratingImdb && !out.imdb) out.imdb = parseFloat(j.ratingImdb);
                    }).always(finish);
            };
            if (kpKey && !out.kpd) { pending++; kp(); }

            if (!pending && !(out.imdb || out.rt || out.kp)) done(out);
        }
    };

    // Источник данных Lampa для полного списка «Похожие»: category_full берёт карточки отсюда,
    // а открываются они как обычные карточки TMDB
    var RelSource = {
        name: 'mobui_related',
        store: {},
        init: function () {
            try {
                if (Lampa.Api.sources[this.name]) return;
                var self = this;
                Lampa.Api.sources[this.name] = {
                    list: function (params, done, fail) {
                        var items = self.store[params.url] || [];
                        if (!items.length) return fail && fail();
                        done({ results: items, page: 1, total_pages: 1, total_results: items.length });
                    },
                    full: function (params, done, fail) { Lampa.Api.sources.tmdb.full(params, done, fail); },
                    clear: function () { }
                };
            } catch (e) { }
        }
    };

    var Online = {
        init: function () {
            var self = this;

            // Фильтр Lampac нужен, чтобы открывать его меню из своих кнопок
            try {
                var Orig = Lampa.Filter;
                if (Orig && !Orig.mobui) {
                    var Wrapped = function (object) {
                        var f = new Orig(object);
                        if (object) object.mobuiFilter = f;
                        return f;
                    };
                    Wrapped.prototype = Orig.prototype;
                    Wrapped.mobui = true;
                    Lampa.Filter = Wrapped;
                }
            } catch (e) { }

            Lampa.Listener.follow('activity', function (e) {
                if (e.type !== 'start') return;
                // UAFresh — та же наша страница: его данные и плеер, наш вид
                var uaf = e.component === 'uakino_online' && !!e.object;
                var on = (isOnlineComponent(e.component) && e.object && !self.nova()) || uaf;
                document.body.classList.toggle('mobui-onl', !!on);
                document.body.classList.toggle('mobui-uaf', !!uaf);
                syncHead(); setTimeout(syncHead, 0);
                if (uaf) e.object.mobuiUaf = true;
                var mv = on ? (e.object.movie || {}) : null;
                // «Вы интересовались»: запоминаем открытую страницу онлайна
                if (on && mv && mv.id && !e.object.mobuiOpened) { e.object.mobuiOpened = true; try { Continue.open(mv, true); } catch (err) { } }
                Header.setSub(on ? (mv.name || mv.title || mv.original_name || mv.original_title || '') : '');
                if (on) self.attach(e.object);
            });
        },

        attach: function (object) {
            var self = this;
            var root = $(object.activity && object.activity.render ? object.activity.render() : []);
            if (!root.length) return;
            if (object.mobuiOnline) {
                // Lampac при смене источника пересоздаёт страницу: объект новый (копия старого),
                // а наше состояние переезжает вместе с ним
                var old = object.mobuiOnline;
                Object.defineProperty(old, 'obj', { value: object, writable: true, configurable: true, enumerable: false });
                if (old.bg) Bg.set(old.bg);
                if (old.root[0] !== root[0]) {
                    old.root = root;
                    // новая страница собирается заново — снова скелетон, пока не успокоится
                    old.wait = true;
                    old.lastMut = Date.now();
                    old.waitUntil = Date.now() + 4000;
                    old.holdTop = 0;
                    old.topUntil = Date.now() + 6000;
                    setTimeout(function () { self.sync(object); }, 4100);
                    this.observe(object);
                }
                return this.sync(object);
            }

            var st = object.mobuiOnline = {
                root: root,
                movie: object.movie || {},
                uaf: !!object.mobuiUaf,
                view: Lampa.Storage.get('mobui_online_view', 'grid'),
                reversed: false,
                desc: {},
                epi: {},
                details: null
            };
            // неперечисляемое: Lampa сохраняет объект страницы в JSON, а это ссылка на него же
            Object.defineProperty(st, 'obj', { value: object, writable: true, configurable: true, enumerable: false });

            st.head = this.header(object);

            // Пока данные не собрались — скелетон, потом всё проявляется разом
            st.wait = true;
            st.waitUntil = Date.now() + 5000;
            // Lampac фокусирует последний просмотренный вариант, и Lampa прокручивает к нему —
            // на телефоне страница открывалась не сверху. Пока человек сам не тронул экран, держим верх
            st.holdTop = 0;
            st.topUntil = Infinity;
            setTimeout(function () { self.sync(object); }, 5100);

            this.observe(object);

            this.details(object);
            this.sync(object);
        },

        observe: function (object) {
            var self = this;
            var st = object.mobuiOnline;
            if (st.watch) st.watch.disconnect();
            var timer;
            st.watch = new MutationObserver(function (records) {
                // свои же правки (шапка, подписи серий) не считаем
                var foreign = false;
                for (var i = 0; i < records.length && !foreign; i++) {
                    var n = records[i].target;
                    if (n.nodeType !== 1) n = n.parentNode;
                    if (records[i].type === 'attributes' && !(n && n.closest && n.closest('.time-line, .uakino-online__thumb'))) continue;
                    if (!n || !n.closest || !n.closest('.mobui-online, .mobui-ep__info, .mobui-ep__tags, .mobui-related')) foreign = true;
                }
                if (!foreign) return;
                st.lastMut = Date.now();
                clearTimeout(timer);
                timer = setTimeout(function () { self.sync(object); }, 60);
            });
            st.watch.observe(st.root[0], { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
        },

        // ---------- данные ----------

        details: function (object) {
            var self = this;
            var st = object.mobuiOnline;
            var m = st.movie;
            if (!m.id) return;
            var tv = isSeries(m);
            var method = (tv ? 'tv/' : 'movie/') + m.id + '?append_to_response=' + (tv ? 'content_ratings,aggregate_credits' : 'release_dates,credits') + ',external_ids,recommendations';

            try {
                Lampa.Api.sources.tmdb.get(method, {}, function (json) {
                    st.details = json || {};
                    self.sync(object);
                    self.fillInfo(object);
                    self.fillPeople(object);
                    self.rates(object);
                    self.related(object);
                }, function () { st.details = st.details || {}; self.sync(object); });
            } catch (e) { st.details = {}; }

            Art.get(m, function (art) {
                st.art = art;
                self.fillCover(object);
            });

            if (coverMode() === 'trailer') this.trailer(object);
        },

        // «Похожие» после списка: рекомендации TMDB, если их нет — similar. Карточки как на главной
        related: function (object) {
            var self = this;
            var st = object.mobuiOnline;
            var m = st.movie;
            var tv = isSeries(m);
            var method = (tv ? 'tv/' : 'movie/') + m.id;
            var draw = function (list, path) {
                st.relFull = (list || []).slice();
                list = (list || []).filter(function (it) { return it && it.id && it.poster_path; }).slice(0, 20);
                if (!list.length) return;
                var rel = $(
                    '<div class="items-line mobui-related">' +
                        '<div class="items-line__head"><div class="items-line__title"></div><div class="items-line__more selector"></div></div>' +
                        '<div class="items-line__body"><div class="scroll scroll--horizontal"><div class="scroll__content"><div class="scroll__body"></div></div></div></div>' +
                    '</div>'
                );
                var relTitle = t(tv ? 'o_related_tv' : 'o_related');
                rel.find('.items-line__title').text(relTitle);
                rel.find('.items-line__more').text(t('more'));
                // «Ещё»: подборка Trakt, за ней рекомендации и похожие из TMDB, без повторов
                onTap(rel.find('.items-line__more'), function () {
                    self.relatedAll(object, st.relFull, function (all) {
                        var key = 'k' + m.id + (tv ? 'tv' : 'mv');
                        RelSource.store[key] = all;
                        Lampa.Activity.push({ url: key, title: relTitle, component: 'category_full', source: RelSource.name, page: 1 });
                    });
                });
                var row = rel.find('.scroll__body');
                list.forEach(function (it) {
                    var isTv = !!(it.name || it.first_air_date) && !it.title;
                    if (isTv && !it.original_name) it.original_name = it.name;
                    var card = document.createElement('div');
                    card.className = 'card selector ' + (isTv ? 'card--tv' : 'card--movie');
                    card.innerHTML = '<div class="card__view"><img class="card__img" loading="lazy" alt=""></div><div class="card__title"></div>';
                    card.querySelector('img').src = tmdbImg(it.poster_path, 'w342');
                    card.querySelector('img').onload = function () { card.classList.add('card--loaded'); };
                    card.querySelector('.card__title').textContent = it.title || it.name || '';
                    card.card_data = it;
                    onTap($(card), function () {
                        Lampa.Activity.push({ url: '', component: 'full', id: it.id, method: isTv ? 'tv' : 'movie', card: it, source: 'tmdb' });
                    });
                    row[0].appendChild(card);
                });
                st.rel = rel;
                self.sync(object);
            };
            var rec = (st.details && st.details.recommendations && st.details.recommendations.results) || [];
            var tmdbSimilar = function () {
                try {
                    Lampa.Api.sources.tmdb.get(method + '/similar', {}, function (json) {
                        var sim = (json && json.results) || [];
                        draw(sim.length > rec.length ? sim : rec, method + (sim.length > rec.length ? '/similar' : '/recommendations'));
                    }, function () { draw(rec, method + '/recommendations'); });
                } catch (e) { draw(rec, method + '/recommendations'); }
            };
            var fallback = function () {
                if (rec.length >= 4) return draw(rec, method + '/recommendations');
                tmdbSimilar();
            };
            // Сначала Trakt: подборки у него точнее. Карточки — из TMDB по tmdb id (язык, постер, жанры)
            var kind = tv ? 'shows' : 'movies';
            var hdr = { 'Content-Type': 'application/json', 'trakt-api-version': '2', 'trakt-api-key': Ratings.TRAKT };
            var traktRelated = function (id) {
                $.ajax({ url: 'https://api.trakt.tv/' + kind + '/' + encodeURIComponent(id) + '/related?limit=100', headers: hdr, dataType: 'json', timeout: 10000 })
                    .done(function (list) {
                        var ids = (list || []).map(function (x) { return x && x.ids && x.ids.tmdb; }).filter(Boolean);
                        if (ids.length < 4) return fallback();
                        var got = {}, left = ids.length;
                        ids.forEach(function (tid) {
                            var one = function () { if (--left === 0) {
                                var items = ids.map(function (k) { return got[k]; }).filter(Boolean);
                                if (items.length < 4) fallback(); else draw(items, '');
                            } };
                            try {
                                Lampa.Api.sources.tmdb.get((tv ? 'tv/' : 'movie/') + tid, {}, function (j) { if (j && j.id) got[tid] = j; one(); }, one);
                            } catch (e) { one(); }
                        });
                    })
                    .fail(fallback);
            };
            var imdb = st.details && st.details.external_ids && st.details.external_ids.imdb_id;
            if (imdb) return traktRelated(imdb);
            $.ajax({ url: 'https://api.trakt.tv/search/tmdb/' + m.id + '?type=' + (tv ? 'show' : 'movie'), headers: hdr, dataType: 'json', timeout: 10000 })
                .done(function (r) {
                    var it = r && r[0] && r[0][tv ? 'show' : 'movie'];
                    if (it && it.ids && it.ids.slug) traktRelated(it.ids.slug); else fallback();
                })
                .fail(fallback);
            return;
        },

        // Полный список для «Ещё»: что было в ряду + рекомендации и похожие TMDB
        relatedAll: function (object, first, done) {
            var st = object.mobuiOnline;
            var tv = isSeries(st.movie);
            var method = (tv ? 'tv/' : 'movie/') + st.movie.id;
            var seen = {}, all = [];
            var add = function (arr) {
                (arr || []).forEach(function (it) {
                    if (!it || !it.id || !it.poster_path || seen[it.id] || it.id === st.movie.id) return;
                    seen[it.id] = 1;
                    it.source = 'tmdb';
                    all.push(it);
                });
            };
            add(first);
            add(st.details && st.details.recommendations && st.details.recommendations.results);
            if (st.relSimilar) { add(st.relSimilar); return done(all); }
            var fin = function (json) { st.relSimilar = (json && json.results) || []; add(st.relSimilar); done(all); };
            try { Lampa.Api.sources.tmdb.get(method + '/similar', {}, fin, function () { fin(null); }); } catch (e) { fin(null); }
        },

        // Язык трейлера из настроек: «как в интерфейсе» или конкретный; запасной — английский
        trailerLang: function () {
            var v = Lampa.Storage.get('mobui_trailer_lang', 'auto');
            if (v === 'auto' || !v) v = Lampa.Storage.get('language', 'ru') || 'ru';
            return v;
        },

        trailer: function (object) {
            var self = this;
            var st = object.mobuiOnline;
            var m = st.movie;
            var lang = this.trailerLang();
            var done = function () { st.trailerDone = true; self.sync(object); };
            // TMDB отдаёт ролики на языке запроса плюс перечисленные в include_video_language
            var url = (isSeries(m) ? 'tv/' : 'movie/') + m.id + '/videos?include_video_language=' + lang + ',en,null';
            var rank = function (v) {
                var r = 0;
                if (v.iso_639_1 === lang) r += 100;
                else if (v.iso_639_1 === 'en') r += 50;
                if (v.type === 'Trailer') r += 10;
                if (v.official) r += 5;
                return r;
            };
            try {
                Lampa.Api.sources.tmdb.get(url, {}, function (json) {
                    var list = (json.results || []).filter(function (v) { return v.site === 'YouTube' && /trailer|teaser/i.test(v.type || ''); });
                    list.sort(function (a, b) { return rank(b) - rank(a); });
                    if (list[0]) { st.trailer = list[0].key; self.fillCover(object); }
                    done();
                }, done);
            } catch (e) { st.trailerDone = true; }
        },

        // ---------- шапка ----------

        header: function (object) {
            var st = object.mobuiOnline;
            var m = st.movie;
            var tv = isSeries(m);

            var head = $(
                '<div class="mobui-online">' +
                    '<div class="mobui-online__cover">' +
                        '<div class="mobui-online__poster">' +
                            '<img class="mobui-online__img" alt="">' +
                            '<img class="mobui-online__logo" alt="">' +
                            '<div class="mobui-online__badges"></div>' +

                            '<div class="mobui-online__bottom">' +
                                '<div class="mobui-btn mobui-btn--white mobui-online__watch">' + icon('play') + '<span></span></div>' +
                                '<div class="mobui-online__progress"></div>' +
                                '<div class="mobui-online__favs"><div class="mobui-online__fav selector">' + icon('bookmark-16') + '</div></div>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                    '<div class="mobui-online__title"></div>' +
                    '<div class="mobui-online__meta mobui-meta"></div>' +
                    '<div class="mobui-online__rates"></div>' +
                    '<div class="mobui-online__descr"></div>' +
                    '<div class="mobui-online__facts"></div>' +
                    '<div class="mobui-online__crew"></div>' +
                    '<div class="mobui-online__people"></div>' +
                    '<div class="mobui-online__more selector"><span>' + esc(t('o_details')) + '</span><span class="mobui-chevron">' + icon('chevron-right') + '</span></div>' +
                    '<div class="mobui-online__sep"></div>' +
                    // Источник — отдельной строкой на всю ширину (в украинском интерфейсе в ряд не влезал)
                    '<div class="mobui-online__pick mobui-online__source selector"><div><small>' + esc(t('o_source')) + '</small><span class="mobui-online__srcline"><span class="mobui-online__q"></span><span class="mobui-online__name"></span></span></div>' + icon('s-chevron') + '</div>' +
                    '<div class="mobui-online__row mobui-online__row--pick">' +
                        '<div class="mobui-online__pick mobui-online__season selector"><div><small></small><b></b></div>' + icon('s-chevron') + '</div>' +
                        '<div class="mobui-online__pick mobui-online__voice selector"><div><small>' + esc(t('o_voice')) + '</small><b></b></div>' + icon('s-chevron') + '</div>' +
                    '</div>' +
                    '<div class="mobui-online__sep mobui-online__sep--tools"></div>' +
                    '<div class="mobui-online__row mobui-online__row--tools">' +
                        '<div class="mobui-online__ctl mobui-online__sort selector">' + icon('o-sort') + '<span>' + esc(t('o_reversed')) + '</span></div>' +
                        '<div class="mobui-online__ctl mobui-online__view selector"><i></i><span></span></div>' +
                    '</div>' +
                    '<div class="mobui-online__ranges"></div>' +
                '</div>'
            );

            // Explorer Lampa дописывает в карточку заглушки («Фильм не найден»), поэтому
            // у сериала берём name, а настоящее название уточняем из TMDB
            head.find('.mobui-online__title').text(tv ? (m.name || m.original_name || '') : (m.title || m.original_title || ''));
            head.find('.mobui-online__descr').text(m.overview || '');
            head.toggleClass('mobui-online--tv', tv);

            // «Полный кавер»: постер без текста на всю ширину, под шапкой; закладка — справа вверху
            if (coverMode() === 'full') {
                head.addClass('mobui-online--full');
                head.find('.mobui-online__poster').append(head.find('.mobui-online__favs'));
                this.dockFull(object, head);
            }

            var self = this;
            var fav = function () { try { return !!Lampa.Favorite.check(m).book; } catch (e) { return false; } };
            head.find('.mobui-online__fav').toggleClass('on', fav());
            onTap(head.find('.mobui-online__fav'), function () {
                try { Lampa.Favorite.toggle('book', m); } catch (e) { }
                head.find('.mobui-online__fav').toggleClass('on', fav());
                Toast.show(t(fav() ? 'fav_added' : 'fav_removed'), 'bookmark-16');
            });
            onTap(head.find('.mobui-online__more'), function () {
                head.toggleClass('mobui-online--open');
                head.find('.mobui-online__more > span').first().text(t(head.hasClass('mobui-online--open') ? 'less' : 'o_details'));
            });
            onTap(head.find('.mobui-online__source'), function () { self.sources(object); });
            onTap(head.find('.mobui-online__season'), function () { if (!head.hasClass('mobui-online--flat')) self.pick(object, 'season'); });
            onTap(head.find('.mobui-online__voice'), function () { self.pick(object, 'voice'); });
            onTap(head.find('.mobui-online__sort'), function () {
                st.reversed = !st.reversed;
                self.sync(object);
            });
            onTap(head.find('.mobui-online__view'), function () {
                st.view = st.view === 'grid' ? 'list' : 'grid';
                Lampa.Storage.set('mobui_online_view', st.view);
                self.sync(object);
            });
            onTap(head.find('.mobui-online__watch'), function () {
                if (st.next) st.next.trigger('hover:enter');
            });

            return head;
        },

        // Верх постера — у верхнего края шапки (шапка стеклянная, постер просвечивает)
        dockFull: function (object, head) {
            var st = object.mobuiOnline;
            var dock = function () {
                if (document.body.classList.contains('mobui-player-open')) return;
                var hd = document.querySelector('.mobui-head');
                var cover = head.find('.mobui-online__cover')[0];
                if (!hd || !cover || !cover.offsetParent) return;
                cover.style.marginTop = '0px';
                var sc = scrollerOf(head[0]);
                var list = head.closest('.scroll__body')[0];
                var moved = 0;
                try { moved = list ? new DOMMatrix(getComputedStyle(list).transform).m42 : 0; } catch (e) { }
                var top = cover.getBoundingClientRect().top + (sc ? sc.scrollTop : 0) - moved;
                var hr = hd.getBoundingClientRect();
                var gap = top - hr.top;
                cover.style.marginTop = gap > 0 ? -gap + 'px' : '0px';
                cover.style.setProperty('--mu-full-head', Math.round(hr.height) + 'px');
                // скелетон обложки — ровно там же, где будет постер
                if (st.skel) st.skel.find('.mobui-skel__cover').css('margin-top', cover.getBoundingClientRect().top - st.skel[0].getBoundingClientRect().top + 'px');
            };
            st.dock = dock;
            [0, 300, 1000, 2500].forEach(function (ms) { setTimeout(dock, ms); });
            window.addEventListener('resize', dock);

            // Область прокрутки этой страницы начинается от верха шапки (а не под ней):
            // постер в списке заходит под стеклянную шапку и прокручивается вместе со страницей
            var act = head.closest('.activity');
            var mark = function () {
                if (!act.length) act = head.closest('.activity');
                if (act.length && !act.hasClass('mobui-act-full')) {
                    act.addClass('mobui-act-full');
                    try { Lampa.Layer.update(); } catch (e) { }
                    dock();
                }
            };
            var timer;
            var head2 = function () {
                if (!document.body.contains(head[0])) { clearInterval(timer); syncHead(); return; }
                mark();
                syncHead();
            };
            timer = setInterval(head2, 250);
            setTimeout(head2, 0);
            var stop = function () { clearInterval(timer); };

            var prev = st.cleanup;
            st.cleanup = function () { window.removeEventListener('resize', dock); stop(); if (prev) prev(); };
        },

        fillCover: function (object) {
            var st = object.mobuiOnline;
            var head = st.head;
            var art = st.art || {};
            var m = st.movie;

            if (st.trailer) {
                if (!head.hasClass('mobui-online--trailer')) {
                    head.addClass('mobui-online--trailer');
                    // Трейлер стартует сам, без звука (иначе iOS не даст автозапуск) и без
                    // интерфейса YouTube: плеер выше блока, его верх и низ с надписями обрезаны.
                    // Кадр-обложка лежит сверху, пока видео реально не пошло
                    var key = st.trailer;
                    var origin = encodeURIComponent(location.origin);
                    var box = $('<div class="mobui-online__trailer">' +
                        '<div class="mobui-online__yt"></div>' +
                        '<img class="mobui-online__poster-img" alt="">' +
                        '<div class="mobui-tr__ui">' +
                            '<div class="mobui-tr__bar">' +
                                '<div class="mobui-tr__btn mobui-tr__toggle"><i class="mobui-tr__i-play">' + icon('play') + '</i><i class="mobui-tr__i-pause">' + icon('pause') + '</i></div>' +
                                '<div class="mobui-tr__time"></div>' +
                                '<div class="mobui-tr__btn mobui-tr__sound">' + icon('volume-x') + icon('volume-2') + '</div>' +
                            '</div>' +
                        '</div>' +
                        '<div class="mobui-tr__line"><div></div></div>' +
                    '</div>');
                    var thumb = box.find('img');
                    thumb.on('load', function () {
                        // у некоторых роликов нет maxres — YouTube отдаёт заглушку 120×90
                        if (this.naturalWidth < 200 && /maxres/.test(this.src)) this.src = 'https://i.ytimg.com/vi/' + key + '/hqdefault.jpg';
                    }).on('error', function () { if (/maxres/.test(this.src)) this.src = 'https://i.ytimg.com/vi/' + key + '/hqdefault.jpg'; });
                    thumb.attr('src', 'https://i.ytimg.com/vi/' + key + '/maxresdefault.jpg');

                    // Плеер ровно по блоку 16:9. В Lampa стоит <meta name="referrer" content="never">,
                    // а без referrer YouTube отвечает ошибкой 153 — referrerpolicy на самом iframe
                    var frame = $('<iframe referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture" frameborder="0"></iframe>');
                    // nocookie: без рекламы перед роликом (обычный youtube.com её крутит — под обложкой это выглядело как долгая загрузка)
                    frame.attr('src', 'https://www.youtube-nocookie.com/embed/' + key + '?autoplay=1&mute=1&playsinline=1&controls=0&disablekb=1&fs=0&rel=0&iv_load_policy=3&modestbranding=1&enablejsapi=1&origin=' + origin + '&widget_referrer=' + origin);
                    box.find('.mobui-online__yt').append(frame);
                    head.find('.mobui-online__cover').prepend(box);
                    // верх трейлера — вплотную к низу шапки, сколько бы ни было отступа у списка
                    var dock = function () {
                        // Пока открыт плеер (и экран мог быть повёрнут), страница скрыта — замеры неверные
                        if (document.body.classList.contains('mobui-player-open')) return;
                        var hd = document.querySelector('.mobui-head');
                        var cover = head.find('.mobui-online__cover')[0];
                        if (!hd || !cover || !cover.offsetParent) return;
                        // положение считаем «как при прокрутке в самом верху», чтобы отскок
                        // или прокрученный список не сбрасывали отступ
                        cover.style.marginTop = '0px';
                        var sc = scrollerOf(head[0]);
                        var list = head.closest('.scroll__body')[0];
                        var moved = 0;
                        try { moved = list ? new DOMMatrix(getComputedStyle(list).transform).m42 : 0; } catch (e) { }
                        var top = cover.getBoundingClientRect().top + (sc ? sc.scrollTop : 0) - moved;
                        var gap = top - hd.getBoundingClientRect().bottom;
                        cover.style.marginTop = gap > 0 ? -gap + 'px' : '0px';
                    };
                    st.dock = dock;
                    [0, 300, 1000, 2500].forEach(function (ms) { setTimeout(dock, ms); });
                    window.addEventListener('resize', dock);

                    var send = function (func, args) {
                        try { frame[0].contentWindow.postMessage(JSON.stringify({ event: 'command', func: func, args: args || [] }), '*'); } catch (e) { }
                    };
                    var reloadAt = null, restoreSound = false;
                    var muted = true, started = false, playing = false, acted = 0, hideTimer, resume = null, now = 0, cover = null, COVER = 5.2;
                    // обложка поверх ролика, пока он не дойдёт до until (секунды ролика)
                    var hide = function (from, until) { cover = { until: until || COVER, t: Date.now() }; box.addClass('resuming'); };
                    // Старт и повтор: YouTube гасит свои элементы через ~5 с по часам, а не по ходу ролика.
                    // Пока они на экране, ролик идёт под обложкой на 0,25× — за 5 с проходит ~1,2 с,
                    // а не 5. Потом скорость 1× (её смена элементы не возвращает) и обложка сходит
                    var slow = function () {
                        cover = { slow: true, wall: Date.now() + COVER * 1000, t: Date.now() };
                        box.addClass('resuming');
                        send('setPlaybackRate', [0.25]);
                    };
                    // продолжить: отмотать на 5 с назад и показать ролик ровно с точки паузы
                    var resumeAt = function (at) {
                        var back = Math.max(0, at - COVER);
                        hide(back, Math.max(COVER, at));
                        resume = { at: back, t0: Date.now(), wantSound: !muted || restoreSound, tries: 0 };
                        restoreSound = false;
                        send('seekTo', [back, true]); send('playVideo');
                        watch();
                    };

                    // Слой управления: показывается по тапу, сам прячется через 2,5 с, пока видео идёт;
                    // на паузе остаётся
                    var ui = function (on) {
                        clearTimeout(hideTimer);
                        box.toggleClass('ui', !!on);
                        if (on && playing) hideTimer = setTimeout(function () { box.removeClass('ui'); }, 3000);
                    };
                    var clock = function (sec) {
                        sec = Math.max(0, Math.floor(sec || 0));
                        var h = Math.floor(sec / 3600), mm = Math.floor(sec % 3600 / 60), ss = sec % 60;
                        return (h ? h + ':' + pad2(mm) : mm) + ':' + pad2(ss);
                    };
                    var dur = 0;
                    var setPlaying = function (v) {
                        playing = v;
                        box.toggleClass('paused', !v);
                        if (!v) ui(true);
                    };

                    var onMsg = function (e) {
                        if (!/youtube/.test(e.origin || '')) return;
                        // только свой плеер: у страниц онлайна в истории свои трейлеры
                        if (!frame[0] || e.source !== frame[0].contentWindow) return;
                        var d;
                        try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (er) { return; }
                        var info = d && d.info;
                        if (!info) return;
                        var st0 = info.playerState;
                        if (info.duration) dur = info.duration;
                        // пока ролик идёт под обложкой, для человека это загрузка — шкала стоит
                        // на точке, с которой он увидит видео
                        if (typeof info.currentTime === 'number' && dur) {
                            // первые COVER секунд ролика всегда под обложкой — человек их не видит,
                            // поэтому шкала начинается с момента, когда появилась картинка
                            var shown = reloadAt != null ? reloadAt : cover ? (cover.slow ? 0 : cover.until) : info.currentTime;
                            if (!started && !cover) shown = 0;
                            var vis = Math.max(0, shown), vdur = Math.max(1, dur);
                            box.find('.mobui-tr__time').text(clock(vis) + ' / ' + clock(vdur));
                            box.find('.mobui-tr__line > div').css('width', Math.min(100, vis / vdur * 100) + '%');
                        }
                        // YouTube после старта, продолжения и любой перемотки ~5 с держит поверх ролика
                        // название, логотип и «Ещё видео» и сам их гасит. Всё это время ролик идёт
                        // под обложкой; обложка сходит, когда воспроизведение дошло до cover.until
                        if (typeof info.currentTime === 'number') now = info.currentTime;
                        if (!started && (st0 === 1 || (info.currentTime && info.currentTime > 0.2))) {
                            started = true;
                            playing = true;
                            box.removeClass('idle');
                            if (!cover) slow();
                        }
                        // скорость могла не примениться до первого кадра — повторяем, пока под обложкой
                        if (cover && cover.slow && typeof info.playbackRate === 'number' && info.playbackRate !== 0.25 && Date.now() < cover.wall) send('setPlaybackRate', [0.25]);
                        if (cover && cover.slow && Date.now() >= cover.wall) {
                            send('setPlaybackRate', [1]);
                            cover = null;
                            resume = null;
                            box.addClass('playing').removeClass('resuming');
                        }
                        if (cover && !cover.slow && Date.now() - (cover.t || 0) > 400 && now >= cover.until && now < cover.until + 4) {
                            cover = null;
                            resume = null;
                            box.addClass('playing').removeClass('resuming');
                        }
                        if (typeof st0 === 'number') {
                            if (st0 === 0) {
                                // конец ролика — сначала, так же под обложкой
                                send('seekTo', [0, true]); send('playVideo');
                                slow();
                            }
                            else if (reloadAt != null) { if (st0 === 1) send('pauseVideo'); }
                            else if (Date.now() - acted > 1200 && (st0 === 1 || st0 === 2)) setPlaying(st0 === 1);
                        }
                    };
                    window.addEventListener('message', onMsg);
                    // Обработчик — нативный: при смене источника Lampa пересоздаёт страницу, стирает jQuery-обработчики,
                    // а браузер при переносе шапки перезагружает iframe. Новый плеер начинает с нуля —
                    // продолжаем с того же места: если шёл — сразу, если стоял на паузе — по нажатию «плей»
                    var loads = 0;
                    frame[0].addEventListener('load', function () {
                        loads++;
                        try { frame[0].contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'mobui' }), '*'); } catch (e) { }
                        if (loads === 1 || !started) {
                            // замедляем ещё до первого кадра, чтобы под обложкой ушло как можно меньше ролика
                            send('setPlaybackRate', [0.25]);
                            send('playVideo');
                            return;
                        }
                        var at = now;
                        restoreSound = restoreSound || !muted;
                        cover = null; resume = null;
                        if (playing && box.hasClass('playing')) { reloadAt = null; resumeAt(at); }
                        else { reloadAt = at; send('pauseVideo'); }
                    });

                    onTap(box.find('.mobui-tr__toggle'), function () {
                        acted = Date.now();
                        if (!started) { send('playVideo'); return; }
                        if (playing) { send('pauseVideo'); setPlaying(false); resume = null; }
                        else {
                            setPlaying(true);
                            ui(true);
                            if (box.hasClass('playing')) { var from = reloadAt != null ? reloadAt : now; reloadAt = null; resumeAt(from); }
                            else { send('playVideo'); if (cover && cover.slow) slow(); }
                        }
                    });
                    // iOS иногда не даёт продолжить ролик со звуком: он висит на загрузке под обложкой.
                    // Тогда запускаем без звука и включаем звук, когда пошло; не вышло — снова пауза
                    var watchTimer;
                    var watch = function () {
                        clearTimeout(watchTimer);
                        watchTimer = setTimeout(function () {
                            if (!resume) return;
                            if (now > resume.at + 0.3) { if (resume.wantSound && muted) send('unMute'); return watch(); }
                            resume.tries++;
                            if (resume.tries === 1) { send('mute'); send('playVideo'); return watch(); }
                            if (resume.tries === 2) { send('seekTo', [resume.at, true]); send('playVideo'); return watch(); }
                            resume = null; cover = null;
                            box.removeClass('resuming');
                            setPlaying(false);
                        }, 3000);
                    };
                    onTap(box.find('.mobui-tr__sound'), function () {
                        muted = !muted;
                        send(muted ? 'mute' : 'unMute');
                        box.toggleClass('sound', !muted);
                        ui(true);
                    });
                    onTap(box, function () {
                        if (!started) { acted = Date.now(); send('playVideo'); return; }
                        ui(!box.hasClass('ui'));
                    });

                    // Автозапуск не сработал (экономия энергии и т. п.) — показываем «play»
                    setTimeout(function () { if (!started) { box.addClass('idle paused ui'); } }, 2500);
                    // Страница ушла в историю (открыли карточку, сменили источник) — трейлер на паузу,
                    // вернулись — продолжаем под обложкой
                    var away = false, kicks = 0;
                    var vis = setInterval(function () {
                        if (!document.body.contains(box[0])) { clearInterval(vis); window.removeEventListener('message', onMsg); send('pauseVideo'); return; }
                        // Lampa не прячет страницы из истории, а кладёт новую поверх: смотрим на активную
                        var act = box.closest('.activity');
                        var shown = !!box[0].offsetParent && (!act.length || act.hasClass('activity--active'));
                        // автозапуск мог не пройти, пока страница была под скелетоном — повторяем
                        if (shown && !started && kicks < 6) {
                            kicks++;
                            try { frame[0].contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'mobui' }), '*'); } catch (e) { }
                            send('playVideo');
                        }
                        if (!shown && playing && !away) { away = true; send('pauseVideo'); }
                        else if (shown && away) {
                            away = false;
                            if (box.hasClass('playing')) resumeAt(now); else { send('playVideo'); if (cover && cover.slow) slow(); }
                        }
                    }, 700);
                    st.cleanup = function () { clearInterval(vis); window.removeEventListener('message', onMsg); };

                    var book = $('<div class="mobui-online__book selector">' + icon('bookmark-16') + '</div>');
                    head.find('.mobui-online__cover').append($('<div class="mobui-online__actions"></div>').append(head.find('.mobui-online__watch')).append(book));
                    var fav = function () { try { return Lampa.Favorite.check(m).book; } catch (e) { return false; } };
                    book.toggleClass('on', !!fav());
                    onTap(book, function () {
                        try { Lampa.Favorite.toggle('book', m); } catch (e) { }
                        book.toggleClass('on', !!fav());
                        Toast.show(t(fav() ? 'fav_added' : 'fav_removed'), 'bookmark-16');
                    });
                }
                return;
            }

            var img = head.find('.mobui-online__img');
            var logo = head.find('.mobui-online__logo');
            var list = art.backdrops && art.backdrops.length ? art.backdrops : (m.backdrop_path ? [m.backdrop_path] : []);
            if (head.hasClass('mobui-online--full')) {
                // постер без текста (название и так ниже); нет такого — обычный постер.
                // Пока не знаем, есть ли он, картинку не ставим — чтобы потом не подменять
                if (!st.art) return;
                if (art.poster === undefined) {
                    var self = this;
                    if (!st.posterAsked) { st.posterAsked = true; Art.poster(m, function () { self.fillCover(object); }); }
                    return;
                }
                list = art.poster ? [art.poster] : (m.poster_path ? [m.poster_path] : list);
            }
            if (list.length && !img.attr('src')) {
                img.on('load', function () { img.addClass('loaded'); });
                img.attr('src', tmdbImg(list[0], 'w780'));
                // Меш-градиент фона — из той же обложки
                st.bg = tmdbImg(list[0], 'w500');
                if (head.hasClass('mobui-online--full')) { st.solidBg = st.bg; Bg.solid(st.bg); }
                else Bg.set(st.bg);
            }
            if (art.logo && !logo.attr('src') && !head.hasClass('mobui-online--full')) {
                logo[0].crossOrigin = 'anonymous';
                logo.on('load', function () {
                    try { if (Art.isDark(logo[0])) logo.addClass('mobui-wide-logo--light'); } catch (e) { }
                    logo.addClass('loaded');
                });
                logo.on('error', function () {
                    if (logo[0].crossOrigin) { var s = logo.attr('src'); logo[0].removeAttribute('crossorigin'); logo.attr('src', s); }
                });
                logo.attr('src', tmdbImg(art.logo, 'w500'));
            }
        },

        fillInfo: function (object) {
            var st = object.mobuiOnline;
            var d = st.details || {};
            var m = st.movie;
            var tv = isSeries(m);
            var head = st.head;

            // Жанр • годы • возраст • длительность
            var year = String(d.first_air_date || d.release_date || m.first_air_date || m.release_date || '').slice(0, 4);
            if (tv && year && d.status && !/ended|canceled/i.test(d.status)) year += '-';
            else if (tv && year && d.last_air_date && d.last_air_date.slice(0, 4) !== year.slice(0, 4)) year += '–' + d.last_air_date.slice(0, 4);

            var pg = '';
            try { pg = Lampa.Api.sources.tmdb.parsePG(d) || ''; } catch (e) { }
            var run = tv ? ((d.episode_run_time || [])[0] || (d.last_episode_to_air || {}).runtime) : d.runtime;

            // На странице онлайна вместо «Фильм/Сериал» — жанр (как у Trakt): из TMDB, иначе из Trakt, иначе тип
            var rest = [year, pg, run ? run + t('o_min') : ''];
            var genre = cardGenre(d) || cardGenre(m);
            head.find('.mobui-online__meta').html(metaLine([genre || t(tv ? 'series' : 'movie')].concat(rest)));
            if (!genre && m && m.id) traktGenre(m, function (g) {
                if (g) head.find('.mobui-online__meta').html(metaLine([g].concat(rest)));
            });
            if (d.name || d.title) head.find('.mobui-online__title').text(d.name || d.title);
            if (d.overview) head.find('.mobui-online__descr').text(d.overview);
            this.moreToggle(object);

            this.drawRates(object);
            this.moreToggle(object);
        },

        // «Ещё» нужен, если описание не влезает или есть кого показать в составе
        moreToggle: function (object) {
            var head = object.mobuiOnline.head;
            var long = head.find('.mobui-online__descr').text().length > 120;
            head.find('.mobui-online__more').toggle(long || head.find('.mobui-online__person').length > 0);
        },

        // Режиссёр (у сериала — создатель) и главные актёры: показываются, когда описание раскрыто
        fillPeople: function (object) {
            var st = object.mobuiOnline;
            var d = st.details || {};
            var tv = isSeries(st.movie);
            var head = st.head;

            // Бюджет и сборы (у фильмов; TMDB даёт их в долларах)
            var money = function (v) {
                if (!v) return '';
                var lang = Lampa.Storage.get('language', 'ru');
                if (v >= 1e9) return '$' + (v / 1e9).toFixed(v >= 1e10 ? 0 : 1).replace('.0', '') + (lang === 'en' ? 'B' : lang === 'uk' ? ' млрд' : ' млрд');
                return '$' + Math.round(v / 1e6) + (lang === 'en' ? 'M' : ' млн');
            };
            var facts = [];
            if (!tv && d.budget) facts.push([t('o_budget'), money(d.budget)]);
            if (!tv && d.revenue) facts.push([t('o_revenue'), money(d.revenue)]);
            head.find('.mobui-online__facts').html(facts.map(function (f) {
                return '<div class="mobui-online__rate mobui-online__fact"><b>' + esc(f[1]) + '</b><small>' + esc(f[0]) + '</small></div>';
            }).join(''));

            var pill = function (p) {
                var el = $(
                    '<div class="mobui-person mobui-person--sm mobui-online__person selector">' +
                        '<div class="mobui-person__photo"></div>' +
                        '<div class="mobui-person__body"><div class="mobui-person__name"></div><div class="mobui-person__roles mobui-meta"></div></div>' +
                    '</div>'
                );
                el.find('.mobui-person__name').text(p.name);
                el.find('.mobui-person__roles').text(p.role || '').toggle(!!p.role);
                if (p.photo) el.find('.mobui-person__photo').append($('<img alt="">').attr('src', tmdbImg(p.photo, 'w185')));
                else el.find('.mobui-person__photo').text((p.name || '?').charAt(0));
                onTap(el, function () {
                    Lampa.Activity.push({ url: '', title: p.name, component: 'actor', id: p.id, source: 'tmdb' });
                });
                return el;
            };

            // Режиссёр (у сериала — создатели) — отдельно
            var crew = [];
            if (tv) (d.created_by || []).slice(0, 2).forEach(function (p) { crew.push({ id: p.id, name: p.name, photo: p.profile_path }); });
            else ((d.credits && d.credits.crew) || []).filter(function (p) { return p.job === 'Director'; }).slice(0, 2).forEach(function (p) {
                crew.push({ id: p.id, name: p.name, photo: p.profile_path });
            });
            var crewBox = head.find('.mobui-online__crew').empty();
            if (crew.length) {
                crewBox.append('<div class="mobui-online__label">' + esc(t(tv ? 'o_creator' : 'o_director')) + '</div>');
                var cr = $('<div class="mobui-online__strip"></div>');
                crew.forEach(function (p) { cr.append(pill(p)); });
                crewBox.append(cr);
            }

            // Актёры — строкой ниже
            var cast = tv ? ((d.aggregate_credits && d.aggregate_credits.cast) || []) : ((d.credits && d.credits.cast) || []);
            var box = head.find('.mobui-online__people').empty();
            if (cast.length) {
                box.append('<div class="mobui-online__label">' + esc(t('o_cast')) + '</div>');
                var row = $('<div class="mobui-online__strip"></div>');
                cast.slice(0, 12).forEach(function (p) {
                    var role = tv ? ((p.roles || [])[0] || {}).character : p.character;
                    row.append(pill({ id: p.id, name: p.name, role: role, photo: p.profile_path }));
                });
                box.append(row);
            }
            this.moreToggle(object);
        },

        // Рейтинги: TMDB сразу, IMDb / Rotten Tomatoes / Кинопоиск — когда придут
        rates: function (object) {
            var self = this;
            var st = object.mobuiOnline;
            Ratings.get(st.movie, st.details || {}, function (r) {
                st.rates = r;
                self.drawRates(object);
            });
        },

        drawRates: function (object) {
            var st = object.mobuiOnline;
            var d = st.details || {};
            var m = st.movie;
            var r = st.rates || {};
            var out = [];
            var vals = {
                imdb: r.imdb || parseFloat(m.imdb_rating || 0),
                rt: r.rt,
                rtu: r.rtu,
                kp: r.kp || parseFloat(m.kp_rating || 0),
                mc: r.mc,
                trakt: r.trakt,
                lb: r.lb,
                tmdb: parseFloat(d.vote_average || m.vote_average || 0)
            };
            var fmt = function (id, v) {
                if (id === 'rt' || id === 'rtu') return Math.round(v) + '%';
                if (id === 'mc') return String(Math.round(v));
                return v.toFixed(1);
            };
            Ratings.chosen().forEach(function (id) {
                var meta = Ratings.LIST.filter(function (x) { return x.id === id; })[0];
                if (meta && vals[id]) out.push([fmt(id, vals[id]), meta.label]);
            });
            // Меньше трёх из выбранного — добираем следующими доступными по списку
            if (out.length < 3) {
                var have = Ratings.chosen();
                Ratings.LIST.forEach(function (meta) {
                    if (out.length >= 3 || have.indexOf(meta.id) >= 0 || !vals[meta.id]) return;
                    out.push([fmt(meta.id, vals[meta.id]), meta.label]);
                });
            }
            st.head.find('.mobui-online__rates').html(out.slice(0, 4).map(function (x) {
                return '<div class="mobui-online__rate"><b>' + esc(x[0]) + '</b><small>' + esc(x[1]) + '</small></div>';
            }).join('')).toggle(out.length > 0);
        },

        // ---------- выбор источника, сезона, озвучки ----------

        // Узкий экран или длинные подписи («Зворотний», «Список»): если имени источника тесно,
        // источник встаёт на всю ширину, а «Обратный» и «Сетка/Список» — строкой ниже
        // Диапазоны серий по 50 от первой серии в списке: 151–200, 201–250…
        // Показываем выбранный, остальные серии прячем (и не грузим для них кадры).
        // По умолчанию — диапазон, где серия «Продолжить»; при смене озвучки, если серий
        // выбранного диапазона нет, — тоже он
        ranges: function (object, head, nums, items) {
            var st = object.mobuiOnline, box = head.find('.mobui-online__ranges');
            if (nums.length <= 50) { box.empty().css('display', 'none'); st.range = null; return null; }
            var lo = Math.min.apply(null, nums), hi = Math.max.apply(null, nums), list = [];
            for (var a = lo; a <= hi; a += 50) {
                var b = a + 49;
                var has = nums.some(function (n) { return n >= a && n <= b; });
                if (has) list.push({ from: a, to: Math.min(b, hi) });
            }
            var cur = st.range;
            var valid = cur && list.some(function (r) { return r.from === cur.from && r.to === cur.to; });
            if (!valid) {
                // где продолжать: первая непросмотренная после последней начатой
                var last = -1;
                items.each(function (i) { var es = epState($(this)); if (es.seen || es.pct > 0) last = i; });
                var target = last < 0 ? nums[0] : nums[last];
                if (last >= 0 && epState(items.eq(last)).seen && last + 1 < nums.length) target = nums[last + 1];
                cur = list.filter(function (r) { return target >= r.from && target <= r.to; })[0] || list[0];
                st.range = cur;
            }
            var sig = list.map(function (r) { return r.from + '-' + r.to; }).join(',') + '|' + cur.from;
            if (box.data('sig') !== sig) {
                box.data('sig', sig).empty().css('display', '');
                var self = this;
                list.forEach(function (r) {
                    var chip = $('<div class="mobui-online__range selector">' + r.from + ' - ' + r.to + '</div>');
                    chip.toggleClass('on', r.from === cur.from);
                    onTap(chip, function () {
                        st.range = r;
                        self.sync(object);
                    });
                    box.append(chip);
                });
                var on = box.find('.on')[0];
                if (on) box[0].scrollLeft = Math.max(0, on.offsetLeft - 16);
            }
            return cur;
        },

        fitCtl: function (head) {
            var row = head.find('.mobui-online__source').closest('.mobui-online__row');
            var name = head.find('.mobui-online__name')[0];
            if (!row.length || !name) return;
            row.removeClass('mobui-online__row--wrap');
            if (!name.offsetParent) return;
            if (name.clientWidth < 72 || name.scrollWidth > name.clientWidth + 1) row.addClass('mobui-online__row--wrap');
        },

        sources: function (object) {
            object = this.cur(object);
            this.hold(object);
            if (object.mobuiOnline && object.mobuiOnline.uaf) return this.uafButton(object, 'source');
            var f = object.mobuiFilter;
            if (!f) return;
            var list = f.get('sort') || [];
            var items = list.map(function (x) {
                var p = srcParse(x.title, x.source);
                return { title: p.name, source: x.source, selected: !!x.selected, ghost: x.ghost };
            });

            SelectBox.pick = {
                badges: list.map(function (x) { return srcParse(x.title).q; }),
                dots: list.map(function (x) { return !x.ghost; })
            };
            Lampa.Select.show({
                title: t('o_source'),
                items: items,
                onBack: function () { Lampa.Controller.toggle('content'); },
                onSelect: function (a) {
                    var orig = list.filter(function (x) { return x.source === a.source; })[0] || a;
                    if (orig.selected) return Lampa.Controller.toggle('content');
                    f.onSelect('sort', orig);
                }
            });
        },

        // Сменили источник, сезон или озвучку: Lampac перерисует список, сбросит прокрутку наверх и
        // прокрутит к последней просмотренной серии этого сезона (если такая есть — поэтому «иногда»).
        // Держим страницу там, где человек нажал, пока он сам не тронет экран
        hold: function (object) {
            var st = object && object.mobuiOnline;
            if (!st || !st.sc) return;
            st.holdTop = st.sc.scrollTop;
            st.topUntil = Date.now() + 10000;
        },

        pick: function (object, type) {
            object = this.cur(object);
            this.hold(object);
            if (object.mobuiOnline && object.mobuiOnline.uaf) return type === 'voice' ? this.uafButton(object, 'voice') : this.uafSeason(object);
            var f = object.mobuiFilter;
            if (!f) return;
            var a = (f.get('filter') || []).filter(function (x) { return x.stype === type; })[0];
            if (!a || !a.items) return;

            SelectBox.pick = {};
            Lampa.Select.show({
                title: a.title,
                items: a.items,
                onBack: function () { Lampa.Controller.toggle('content'); },
                onSelect: function (b) {
                    a.items.forEach(function (x) { x.selected = false; });
                    b.selected = true;
                    a.subtitle = b.title;
                    f.onSelect('filter', a, b);
                }
            });
        },

        // ---------- синхронизация с тем, что нарисовал Lampac ----------

        // Nova Plus перерисовывает ту же страницу по-своему: вдвоём получаются дубли,
        // поэтому при включённой Nova наш онлайн не включается
        nova: function () {
            try { return !!(Lampa.Filter && Lampa.Filter.nova_plus_wrapped) && Lampa.Storage.get('nova_plus_enabled', true) !== false; } catch (e) { return false; }
        },

        // Кнопки и колбэки помнят объект страницы на момент создания — берём актуальный
        cur: function (object) {
            return (object && object.mobuiOnline && object.mobuiOnline.obj) || object;
        },

        // Перерисовка страницы онлайна. Её вызывают со всех сторон (наблюдатель за разметкой,
        // ответы TMDB по каждому сезону, нажатия) — на списке в 1000 серий это тормозило всё
        // приложение, вплоть до табов. Поэтому: не чаще раза в 120 мс (последний вызов не теряется)
        // и только пока страница на экране — ушли с неё, догоним при возвращении
        sync: function (object) {
            object = this.cur(object);
            var st = object && object.mobuiOnline;
            if (!st) return;
            var act = null;
            try { act = Lampa.Activity.active(); } catch (e) { }
            if (act && act !== object && act.mobuiOnline !== st) { st.dirty = true; return; }
            var self = this, now = Date.now();
            if (st.syncT) return;
            var wait = 120 - (now - (st.syncAt || 0));
            if (wait <= 0) { st.syncAt = now; this.syncNow(object); return; }
            st.syncT = setTimeout(function () { st.syncT = 0; st.syncAt = Date.now(); self.syncNow(object); }, wait);
        },

        syncNow: function (object) {
            object = this.cur(object);
            var st = object.mobuiOnline;
            if (!st) return;
            st.dirty = false;
            var root = st.root;
            var head = st.head;
            var body = this.listBody(st);
            if (!body.length) return;

            this.guard(body[0], head[0]);
            if (head[0].parentNode !== body[0] || body[0].firstChild !== head[0]) body.prepend(head);
            var sc = scrollerOf(body[0]);
            if (sc && !sc.mobuiTop) {
                sc.mobuiTop = true;
                var touched = function () { st.topUntil = 0; };
                sc.addEventListener('touchstart', touched, { passive: true });
                sc.addEventListener('wheel', touched, { passive: true });
                sc.addEventListener('scroll', function () {
                    var top = st.holdTop || 0;
                    if (Date.now() < (st.topUntil || 0) && Math.abs(sc.scrollTop - top) > 1) sc.scrollTop = top;
                }, { passive: true });
            }
            st.sc = sc;
            if (sc && Date.now() < (st.topUntil || 0) && Math.abs(sc.scrollTop - (st.holdTop || 0)) > 1) sc.scrollTop = st.holdTop || 0;
            if (st.rel && body[0].lastChild !== st.rel[0]) body.append(st.rel);
            body.toggleClass('mobui-ep--list', st.view === 'list').toggleClass('mobui-ep--grid', st.view !== 'list').toggleClass('mobui-ep--movie', !isSeries(st.movie));

            var m = st.movie;
            var tv = isSeries(m);
            if (st.uaf) this.uafAdapt(body);
            var f = st.uaf ? this.uafFilter(object) : object.mobuiFilter;

            // Источник, сезон, озвучка
            var src = f ? (f.get('sort') || []).filter(function (s) { return s.selected; })[0] : null;
            var filt = f ? (f.get('filter') || []) : [];
            var season = filt.filter(function (x) { return x.stype === 'season'; })[0];
            var voice = filt.filter(function (x) { return x.stype === 'voice'; })[0];

            var sp = srcParse(src ? src.title : '', src && src.source);
            st.srcQ = sp.q;
            head.find('.mobui-online__name').text(src ? sp.name : t('o_source'));
            head.find('.mobui-online__q').text(sp.q).toggle(!!sp.q);
            // Сериал без деления на сезоны (у источника один сезон или вкладки нет): вместо сезона —
            // какие серии есть у этой озвучки, без шторки; длинный список делим на диапазоны по 50
            var seasonsN = season && season.items ? season.items.length : 0;
            // Больше 50 серий — диапазоны; меньше — прежний вид: «Серий: 16» сверху, сезон снизу
            aliasPrestige(body);
            // Lampac дописывает в конец «ещё не вышедшие» серии из TMDB (полупрозрачные, без запуска),
            // считая, что номера у источника и TMDB совпадают. При сквозной нумерации (озвучка с
            // 931–960, а 1-й сезон TMDB — 61 серия) это серии 31–61, которых у озвучки нет. Прячем те,
            // что меньше последней настоящей серии; настоящие будущие серии остаются
            var realMax = 0, realMin = 0;
            if (tv) {
                var all = body.find('.online-prestige--full');
                var epNum = function (n) { return parseInt($(n).find('.online-prestige__episode-number').first().text(), 10) || 0; };
                var ghost = function (n) { return n.style && n.style.opacity === '0.5'; };
                all.each(function () {
                    if (ghost(this)) return;
                    var n = epNum(this);
                    if (!n) return;
                    realMax = Math.max(realMax, n);
                    realMin = realMin ? Math.min(realMin, n) : n;
                });
                all.each(function () { $(this).toggleClass('mobui-ep--ghost', ghost(this) && epNum(this) <= realMax); });
            }
            var listLen = body.find('.online-prestige--full').not('.mobui-ep--ghost').length;
            // Новый вид («Эпизоды 931–960») — когда источник отдаёт не сезон, а набор серий со сквозной
            // нумерацией: сезона у него нет или он один, но серии не укладываются в этот сезон на TMDB
            // (номера больше, чем серий в 1-м сезоне TMDB, или начинаются не с 1). Настоящий сезон
            // (мини-сериал, Санта-Барбара по сезонам) — прежний вид «Серий: 200 / Сезон 1»
            var oneSeason = tv && !st.uaf && seasonsN <= 1 && listLen > 0 &&
                (!season || (parseInt(String(season.subtitle || '').replace(/\D+/g, ''), 10) || 1) === 1);
            var c1 = st.tmdbCount && st.tmdbCount[1];
            var asked1 = st.seasonDone && st.seasonDone[1];
            var flat = false, pending = false;
            if (oneSeason) {
                // Источник может опережать TMDB на пару новых серий (на TMDB 15, у источника 16) —
                // это всё ещё сезон. Набор серий — когда номера уходят далеко за сезон TMDB
                if (c1) flat = realMin > 1 || ((+m.number_of_seasons || 2) > 1 && realMax > c1 + Math.max(3, Math.round(c1 * 0.25)));
                else if (asked1 || !m.id) flat = realMin > 1;
                else pending = true;
            }
            // Пока список серий не пришёл (открыли страницу или сменили озвучку) или ещё не ясно,
            // сезон это или набор серий, — скелетон, чтобы поле не прыгало
            head.toggleClass('mobui-online--loading', tv && (!listLen || pending));
            head.toggleClass('mobui-online--flat', flat);
            var showSeason = !!season || flat;
            head.find('.mobui-online__season').toggle(showSeason);
            head.find('.mobui-online__voice').toggle(!!voice);
            head.find('.mobui-online__row--pick').toggle(!!(showSeason || voice)).toggleClass('mobui-online__row--one', !(showSeason && voice));
            if (voice) head.find('.mobui-online__voice b').text(voice.subtitle || '');
            if (season && !flat) head.find('.mobui-online__season b').text(season.subtitle || '');

            head.find('.mobui-online__view i').html(icon(st.view === 'list' ? 'o-grid' : 'o-list'));
            head.find('.mobui-online__view span').text(t(st.view === 'list' ? 'o_grid' : 'o_list'));
            // Сортировка только у сериала; подпись — что будет по нажатию
            head.find('.mobui-online__sort').toggle(tv);
            // у фильмов сортировки нет — переключатель вида стоит слева, а не одиноко справа
            head.find('.mobui-online__row--tools').removeClass('mobui-online__row--end');
            head.find('.mobui-online__sort span').text(t(st.reversed ? 'o_original' : 'o_reversed'));
            this.fitCtl(head);

            // Серии (MODSs рисует их своими классами — дописываем классы Lampac)
            aliasPrestige(body);
            var items = body.find('.online-prestige--full').not('.mobui-ep--ghost');
            var seasonNum = season ? parseInt(String(season.subtitle || '').replace(/\D+/g, ''), 10) || 1 : 0;
            // UAFresh не показывает вкладку, если сезон один, — номер есть в данных каждой серии
            if (!seasonNum && tv && st.uaf) {
                var it0 = items.first().data('item') || {};
                seasonNum = parseInt(it0.season, 10) || 1;
            }
            if (!seasonNum && (flat || pending)) seasonNum = 1;
            var self = this;
            var watched = 0;
            var next = null, lastSeen = -1;

            // Номера серий — до отрисовки: от них зависят диапазоны и что грузить
            var nums = items.toArray().map(function (n, i) {
                return parseInt($(n).find('.online-prestige__episode-number').first().text(), 10) || (seasonNum ? i + 1 : 0);
            });
            // Диапазоны — у любого сериала, где в списке больше 50 серий (и с сезонами: Санта-Барбара)
            if (st.rangeSeason !== seasonNum) { st.rangeSeason = seasonNum; st.range = null; }
            var range = this.ranges(object, head, tv && !st.uaf ? nums : [], items);

            items.each(function (i) {
                var el = $(this);
                el.toggleClass('mobui-ep--out', !!range && (nums[i] < range.from || nums[i] > range.to));
                self.episode(object, el, tv ? seasonNum : 0, i);
                // Отрицательный order: псевдоэлементы списка Lampa (order 0) остаются в конце
                el.css('order', st.reversed ? String(-(i + 1)) : '');
                var es = epState(el);
                var done = es.seen;
                var started = es.pct > 0;
                el.find('.online-prestige__timeline').toggleClass('mobui-started', started && !done);
                if (done) watched++;
                if (done || started) lastSeen = i;
            });

            if (items.length) {
                var target = lastSeen < 0 ? 0 : lastSeen;
                var t0 = items.eq(target);
                if (epState(t0).seen && target + 1 < items.length) t0 = items.eq(target + 1);
                next = t0;
            }
            st.next = next;
            if (flat) {
                var lo = Math.min.apply(null, nums.length ? nums : [0]), hi = Math.max.apply(null, nums.length ? nums : [0]);
                head.find('.mobui-online__season small').text(t('o_eps'));
                head.find('.mobui-online__season b').text(nums.length ? (lo === hi ? String(lo) : lo + '–' + hi) : '');
            }
            else head.find('.mobui-online__season small').text(items.length ? t('o_episodes').replace('{n}', items.length) : '');

            // «Продолжить», если что-то уже смотрели. Фильм, начатый и не досмотренный, —
            // «Продолжить» и время, где остановились
            var mtl = null;
            if (!tv) { try { mtl = Lampa.Timeline.watched(m, true); } catch (e) { } }
            var mtime = mtl && mtl.time > 0 && !(mtl.duration > 0 && mtl.time / mtl.duration * 100 >= doneAt(mtl.duration / 60)) ? mtl.time : 0;
            var watchLabel = t(lastSeen >= 0 || mtime ? 'o_continue' : 'watch');
            if (mtime) watchLabel += ' ' + hms(mtime);
            if (next && tv) {
                var en = next.data('mobuiEp');
                if (en) watchLabel += ' S' + (seasonNum || 1) + '•E' + en;
            }
            head.find('.mobui-online__watch span').text(watchLabel);
            // Список ещё не пришёл (и это не «ничего не найдено») — кнопка скелетоном, а не пустое место
            // (заглушка загрузки Lampac — тоже .online-empty, но без заголовка; «ничего нет» — с заголовком)
            var waiting = !items.length && !body.find('.online-empty__title').length;
            var wbtn = head.find('.mobui-online__watch');
            var wasSkel = wbtn.hasClass('mobui-skel-btn');
            wbtn.toggleClass('mobui-skel-btn', waiting && !next).css('visibility', (next || waiting) ? '' : 'hidden');
            // со скелетона кнопка проявляется плавно, а не появляется рывком
            if (wasSkel && !wbtn.hasClass('mobui-skel-btn')) { wbtn.removeClass('mobui-btn-in'); void wbtn[0].offsetWidth; wbtn.addClass('mobui-btn-in'); }
            head.find('.mobui-online__progress').text(tv && items.length ? t('o_watched').replace('{a}', watched).replace('{b}', items.length).replace('{c}', items.length - watched) : '');

            // Бейджи на обложке: качество, источник, озвучка
            var badges = [];
            var q = st.quality;
            if (q) badges.push(q);
            if (src) badges.push(sp.name);
            if (voice && voice.subtitle) badges.push(voice.subtitle);
            var bhtml = badges.map(function (b) { return badge(b); }).join('');
            if (head.find('.mobui-online__badges').data('h') !== bhtml) head.find('.mobui-online__badges').data('h', bhtml).html(bhtml);

            if (!st.qAsked) {
                st.qAsked = true;
                Quality.get(m, function (qq) { if (qq) { st.quality = qq; self.sync(object); } });
            }

            var maxEp = nums.length ? Math.max.apply(null, nums) : 0;
            // Подбор серий по следующим сезонам TMDB — только для набора серий, не для настоящего сезона
            if (tv && seasonNum && m.id) this.descr(object, seasonNum, flat ? maxEp : 0);
            this.waitState(object, items.length, tv ? seasonNum : 0);
        },

        listBody: function (st) {
            return st.uaf ? st.root.find('.uakino-online__body').first() : st.root.find('.explorer__files-body .scroll__body').first();
        },

        // ---------- UAFresh: его данные и плеер, наш вид ----------
        // Его кнопки и плашки скрыты. Источник, сезон и озвучку читаем с его скрытых кнопок и
        // отдаём в том же виде, что фильтр Lampac; каждую серию перекладываем в разметку Lampac —
        // дальше работают те же шапка, карточки, проценты, «Продолжить», трейлер и «Похожие»
        uafParts: function (object) {
            var body = this.listBody(object.mobuiOnline);
            var filters = body.find('.uakino-online__filters').not('.uakino-online__actions').first().children('.uakino-online__filter');
            var byLabel = function (re) { return filters.filter(function () { return re.test($(this).text()); }).first(); };
            var tabs = body.find('.uakino-online__tabs').not('.uakino-online__ranges').first().children('.uakino-online__filter');
            return {
                source: byLabel(/^\s*Джерело:/),
                voice: byLabel(/^\s*Озвучка:/),
                tabs: tabs,
                quality: $.trim(body.find('.uakino-online__badge--quality').first().text())
            };
        },

        uafFilter: function (object) {
            var p = this.uafParts(object);
            var after = function (el) { return $.trim(String(el.text() || '').replace(/^[^:]*:\s*/, '')); };
            var q = p.quality;
            var qn = 0;
            // подпись UAFresh: «UASerials · 1080p» — качество показываем бейджем
            var name = p.source.length ? after(p.source).split(/\s+[·•]\s+/)[0] : 'UAFresh';
            if (!q && p.source.length) q = (after(p.source).split(/\s+[·•]\s+/)[1] || '');
            qn = /4k|2160/i.test(q) ? 2160 : parseInt(String(q).replace(/\D+/g, ''), 10) || 0;
            return {
                get: function (k) {
                    if (k === 'sort') return [{ title: name + (qn ? ' - ' + qn + 'p' : ''), source: 'uaf', selected: true }];
                    if (k !== 'filter') return [];
                    var out = [];
                    if (p.tabs.length > 1) {
                        var act = p.tabs.filter('.uakino-online__filter--active').first();
                        out.push({ stype: 'season', title: t('o_season'), subtitle: $.trim((act.length ? act : p.tabs.first()).text()), items: [] });
                    }
                    if (p.voice.length) out.push({ stype: 'voice', title: t('o_voice'), subtitle: after(p.voice), items: [] });
                    return out;
                }
            };
        },

        // его же кнопка: откроется его шторка выбора — она в нашем общем стиле
        uafButton: function (object, which) {
            var p = this.uafParts(object);
            var b = which === 'voice' ? p.voice : p.source;
            if (!b.length) return;
            // UAFresh откроет свою шторку через Lampa.Select.show — подменяем её на нашу:
            // название без «· 1080p», качество бейджем, без второй строки; выбор отдаём ему
            var orig = Lampa.Select.show;
            Lampa.Select.show = function (params) {
                Lampa.Select.show = orig;
                try {
                    var list = params.items || [];
                    var qs = [];
                    var items = list.map(function (it) {
                        var parts = String(it.title || '').split(/\s+[·•]\s+/);
                        // качество знают не все источники UAFresh — у остальных «—», чтобы ряд был ровным
                        qs.push(which === 'source' ? (normQuality(parts[1] || '') || '—') : '');
                        var o = $.extend({}, it);
                        o.title = /^торент/i.test(parts[0]) ? t('w_torrents') + ' (UA)' : parts[0];
                        o.subtitle = '';
                        o.mobuiOrig = it;
                        return o;
                    });
                    SelectBox.pick = which === 'source' ? { badges: qs } : {};
                    var onSelect = params.onSelect;
                    return orig.call(this, $.extend({}, params, {
                        title: t(which === 'source' ? 'o_source' : 'o_voice'),
                        items: items,
                        onSelect: function (a) { return onSelect && onSelect(a.mobuiOrig || a); }
                    }));
                } catch (e) { return orig.apply(this, arguments); }
            };
            b.trigger('hover:enter');
            // если UAFresh шторку не открыл — возвращаем как было
            setTimeout(function () { if (Lampa.Select.show !== orig) Lampa.Select.show = orig; }, 1500);
        },

        uafSeason: function (object) {
            var tabs = this.uafParts(object).tabs;
            if (tabs.length < 2) return;
            var items = tabs.map(function (i) {
                var el = $(this);
                return { title: $.trim(el.text()), selected: el.hasClass('uakino-online__filter--active'), index: i };
            }).get();
            SelectBox.pick = {};
            Lampa.Select.show({
                title: t('o_season'),
                items: items,
                onBack: function () { Lampa.Controller.toggle('content'); },
                onSelect: function (a) {
                    Lampa.Controller.toggle('content');
                    tabs.eq(a.index).trigger('hover:enter');
                }
            });
        },

        uafAdapt: function (body) {
            body.find('.uakino-online__item').each(function () {
                var el = $(this);
                var it = el.data('item') || {};
                if (!el.hasClass('online-prestige')) {
                    el.addClass('online-prestige online-prestige--full');
                    el.prepend('<div class="online-prestige__img"><img alt=""></div>');
                    el.append('<div class="online-prestige__timeline"></div>' +
                        '<div class="mobui-uaf-raw"><span class="online-prestige__episode-number"></span><span class="online-prestige__title"></span>' +
                        '<span class="online-prestige__time"></span><span class="online-prestige__quality"></span></div>');
                }
                // кадр: UAFresh кладёт фон в .uakino-online__thumb (сначала задник, потом кадр серии из TMDB)
                var bg = String(el.find('.uakino-online__thumb').css('background-image') || '');
                var m = bg.match(/url\(["']?([^"')]+)["']?\)/);
                if (m && el.data('uafBg') !== m[1]) {
                    el.data('uafBg', m[1]);
                    var pic = el.find('.online-prestige__img > img')[0];
                    if (pic) {
                        pic.mobuiHd = false;
                        // у Lampac кадр проявляется по классу «загружен» — ставим его сами
                        pic.onload = function () { $(pic).parent().addClass('online-prestige__img--loaded'); };
                        pic.src = m[1];
                        if (pic.complete && pic.naturalWidth) $(pic).parent().addClass('online-prestige__img--loaded');
                    }
                }
                el.find('.online-prestige__episode-number').text(it.episode || '');
                el.find('.online-prestige__title').text($.trim(String(el.find('.uakino-online__title').text() || '')
                    .replace(/^\d+\.\s*/, '')
                    .replace(/^(серія|серия|епізод|эпизод|episode)\s*\d+\s*(?:[·•:.\-–—]\s*|$)/i, '')));
                // шкала Lampa: переносим к себе (Lampa обновляет тот же элемент)
                var tl = el.find('.uakino-online__timeline').children();
                if (tl.length) el.find('.online-prestige__timeline').first().append(tl);
                var raw = el.find('.mobui-uaf-raw');
                if (el.hasClass('uakino-online__item--viewed')) { if (!raw.find('.online-prestige__viewed').length) raw.append('<span class="online-prestige__viewed"></span>'); }
                else raw.find('.online-prestige__viewed').remove();
            });
        },

        // Lampa очищает список через body.innerHTML = '' — шапка выпадала и возвращалась,
        // а iframe трейлера при этом перезапускался. Очистка этого списка шапку не трогает
        guard: function (el, keep) {
            if (el.mobuiGuard) return;
            var desc = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
            if (!desc || !desc.set) return;
            el.mobuiGuard = true;
            // UAFresh чистит список через jQuery .empty() — это textContent = ''
            var tdesc = Object.getOwnPropertyDescriptor(Node.prototype, 'textContent');
            if (tdesc && tdesc.set) {
                try {
                    Object.defineProperty(el, 'textContent', {
                        configurable: true,
                        get: function () { return tdesc.get.call(this); },
                        set: function (v) {
                            if (v !== '' || keep.parentNode !== this) return tdesc.set.call(this, v);
                            var n = this.firstChild;
                            while (n) {
                                var next = n.nextSibling;
                                if (n !== keep) this.removeChild(n);
                                n = next;
                            }
                        }
                    });
                } catch (e) { }
            }
            try {
                Object.defineProperty(el, 'innerHTML', {
                    configurable: true,
                    get: function () { return desc.get.call(this); },
                    set: function (v) {
                        if (v !== '' || keep.parentNode !== this) return desc.set.call(this, v);
                        var n = this.firstChild;
                        while (n) {
                            var next = n.nextSibling;
                            if (n !== keep) this.removeChild(n);
                            n = next;
                        }
                    }
                });
            } catch (e) { }
        },

        // Скелетон держим, пока не пришли данные TMDB, серии Lampac и описания сезона.
        // Пустой ответ или ошибка Lampac — тоже ответ; дольше 5 секунд не ждём
        waitState: function (object, count, season) {
            var st = object.mobuiOnline;
            if (!st.wait) return;
            var body = this.listBody(st);
            // ответ — любые карточки Lampac (в том числе папки-подборки) или «пусто»
            var answered = count > 0 || body.find('.online-prestige, .online-empty, .onl-online-empty, .uakino-online__empty').length > 0;
            var trailerOn = coverMode() === 'trailer';
            var ready = st.details && answered && (!season || !count || (st.seasonDone && st.seasonDone[season])) && (!trailerOn || st.trailerDone);
            // Lampac перерисовывает список несколько раз подряд — ждём, пока он успокоится
            var quiet = Date.now() - (st.lastMut || 0);
            if (ready && quiet < 350 && Date.now() < st.waitUntil) {
                var self = this;
                clearTimeout(st.quietTimer);
                st.quietTimer = setTimeout(function () { self.sync(object); }, 360 - quiet);
                ready = false;
            }
            if (!ready && Date.now() < st.waitUntil) {
                // Скелетон — рядом со списком, а не в нём: Lampac очищает список при перерисовке
                var holder = st.uaf ? body.parent() : st.root.find('.explorer__files-body').first();
                if (!st.skel || !st.skel.parent().length) {
                    st.skel = st.skel || this.skeleton(object);
                    holder.prepend(st.skel);
                    if (st.dock) st.dock();
                }
                body.addClass('mobui-onl-wait');
                return;
            }
            st.wait = false;
            if (st.skel) st.skel.remove();
            if (st.dock) setTimeout(st.dock, 0);
            body.removeClass('mobui-onl-wait').addClass('mobui-onl-in');
            setTimeout(function () { body.removeClass('mobui-onl-in'); }, 400);
        },

        skeleton: function (object) {
            var st = object.mobuiOnline;
            var tv = isSeries(st.movie);
            var b = function (cls) { return '<div class="mobui-skel__b ' + (cls || '') + '"></div>'; };
            var ep = '';
            for (var i = 0; i < 3; i++) {
                ep += st.view === 'list'
                    ? '<div class="mobui-skel__ep mobui-skel__ep--list">' + b('mobui-skel__thumb') + '<div class="mobui-skel__col">' + b('mobui-skel__w40') + b('mobui-skel__w60') + b('mobui-skel__w90') + b('mobui-skel__w70') + '</div></div>'
                    : '<div class="mobui-skel__ep">' + b('mobui-skel__frame') + b('mobui-skel__w40') + b('mobui-skel__w60') + b('mobui-skel__w90') + '</div>';
            }
            var full = coverMode() === 'full';
            return $('<div class="mobui-skel' + (full ? ' mobui-skel--full' : '') + '">' +
                b('mobui-skel__cover') +
                b('mobui-skel__title') + b('mobui-skel__w40 mobui-skel__sm') +
                '<div class="mobui-skel__row">' + b('mobui-skel__rate') + b('mobui-skel__rate') + b('mobui-skel__rate') + '</div>' +
                b('mobui-skel__w90') + b('mobui-skel__w70') +
                '<div class="mobui-skel__row">' + b('mobui-skel__ctl mobui-skel__grow') + (tv ? b('mobui-skel__ctl') : '') + b('mobui-skel__ctl') + '</div>' +
                (tv ? '<div class="mobui-skel__row">' + b('mobui-skel__pick mobui-skel__season') + b('mobui-skel__pick mobui-skel__grow') + '</div>' : '') +
                ep +
            '</div>');
        },

        // Одна серия (или у фильма — один вариант озвучки): кадр с лейблами S•E и длительностью,
        // под ним качество, рейтинг, дата • длительность, название и описание
        episode: function (object, el, season, index) {
            var st = object.mobuiOnline;
            var num = parseInt(el.find('.online-prestige__episode-number').first().text(), 10) || (season ? index + 1 : 0);

            // Lampac берёт кадры TMDB шириной 300px — на ретине мыло. Берём 780
            var pic = el.find('.online-prestige__img > img')[0];
            if (pic && pic.src && /\/t\/p\/w300\//.test(pic.src) && !pic.mobuiHd) {
                pic.mobuiHd = true;
                var low = pic.src;
                var hd = new Image();
                hd.onload = function () { pic.src = hd.src; };
                hd.src = low.replace('/t/p/w300/', '/t/p/w780/');
            }
            var key = season + ':' + num;

            // Серия вне выбранного диапазона (её не видно): только номер и отметка для плейлиста,
            // без отрисовки — иначе каждый проход по 1000 серий подвешивал приложение
            if (el.hasClass('mobui-ep--out')) {
                el.data('mobuiEp', num);
                if (season && num && st.movie && st.movie.id) {
                    var es0 = epState(el);
                    var sm0 = SEEN[st.movie.id] || (SEEN[st.movie.id] = {});
                    sm0[key] = { seen: es0.seen, pct: es0.pct };
                }
                return;
            }

            // Кадр серии, которую Lampac не нашёл в TMDB (сквозная нумерация аниме) — ставим сами
            var still = st.still && st.still[key];
            if (still && !el.data('mobuiStill') && !el.hasClass('mobui-ep--out')) {
                var box = el.find('.online-prestige__img');
                var im = box.find('> img')[0];
                if (im && !(im.getAttribute('src') || '')) {
                    el.data('mobuiStill', 1);
                    im.mobuiHd = true;
                    im.onload = function () { box.addClass('online-prestige__img--loaded'); box.find('.online-prestige__loader').remove(); };
                    im.src = tmdbImg(still, 'w780');
                }
            }

            // Серии нет на TMDB (источник опередил TMDB: там 15, у источника 16) — вместо пустого
            // серого кадра задник сериала. Ждём ответа TMDB по сезону, чтобы не перебить настоящий кадр
            if (season && !still && !el.data('mobuiBd') && !el.hasClass('mobui-ep--out') && st.seasonDone && st.seasonDone[season] &&
                !(st.epi[key]) && st.movie && st.movie.backdrop_path) {
                var bbox = el.find('.online-prestige__img');
                var bim = bbox.find('> img')[0];
                if (bim && !(bim.getAttribute('src') || '')) {
                    el.data('mobuiBd', 1);
                    bim.mobuiHd = true;
                    bim.onload = function () { bbox.addClass('online-prestige__img--loaded'); bbox.find('.online-prestige__loader').remove(); };
                    bim.src = tmdbImg(st.movie.backdrop_path, 'w780');
                }
            }

            if (!el.hasClass('mobui-ep')) {
                el.addClass('mobui-ep');
                var img = el.find('.online-prestige__img');
                img.append('<div class="mobui-ep__tags">' +
                    '<div class="mobui-ep__ttop"><span class="mobui-badge mobui-ep__se"></span><span class="mobui-ep__eye">' + icon('eye') + '</span></div>' +
                    '<div class="mobui-ep__tbot"><div class="mobui-ep__trow"><span class="mobui-badge mobui-ep__pct"></span><span class="mobui-badge mobui-ep__time"></span></div><div class="mobui-ep__ibar"><div></div></div></div>' +
                '</div>');
                el.find('.online-prestige__timeline').appendTo(img);
                $('<div class="mobui-ep__info">' +
                    '<div class="mobui-ep__top"><div class="mobui-ep__badges"></div><div class="mobui-ep__date"></div></div>' +
                    '<div class="mobui-ep__head"><div class="mobui-ep__title"></div><div class="mobui-ep__seen">' + icon('eye') + '<span>' + esc(t('o_seen')) + '</span></div></div>' +
                    '<div class="mobui-ep__descr"></div>' +
                    '<div class="mobui-ep__state"></div>' +
                  '</div>').insertAfter(img);
            }

            // Сколько посмотрено: шкала Lampa лежит в .time-line, просмотренные помечены значком
            var es = epState(el);
            var seen = es.seen, pct = es.pct;
            // У фильма нет «просмотрено» — это для серий
            if (!season) { seen = false; if (pct >= 95) pct = 0; }
            // Для плейлиста плеера: «просмотрено» по данным страницы онлайна (там видна и отметка Lampac)
            if (season && num && st.movie && st.movie.id) {
                var sm = SEEN[st.movie.id] || (SEEN[st.movie.id] = {});
                sm[season + ':' + num] = { seen: seen, pct: pct };
            }

            var e = st.epi[key] || {};
            var stamp = key + '|' + !!(st.seasonDone && st.seasonDone[season]) + '|' + !!st.desc[key] + '|' + !!(st.still && st.still[key]) + '|' + !!(st.name && st.name[key]) + '|' + !!st.epi[key] + '|' + !!st.details + '|' + (st.srcQ || '') + '|' + seen + '|' + Math.round(pct);
            if (el.data('mobuiKey') === stamp) return;
            el.data('mobuiKey', stamp).data('mobuiEp', num);

            var isMovie = !isSeries(st.movie);
            var title = el.find('.online-prestige__title').text();
            // У источника вместо названия заглушка «151 серия» — берём название серии из TMDB
            if (season && st.name && st.name[key] && genericEpTitle(title)) title = st.name[key];
            // Своей заглушки источника («16 серия») на языке интерфейса
            else if (season && num && genericEpTitle(title)) title = t('ep_n').replace('{n}', num);
            var rawTitle = title;
            if (isMovie) title = voiceName(title);
            var time = String(el.find('.online-prestige__time').text() || '').trim();
            var quality = (isMovie && normQuality(rawTitle.replace(/^[^\[]*/, ''))) || normQuality(el.find('.online-prestige__quality').text().trim()) || st.srcQ || '';
            var rate = parseFloat(e.vote || el.find('.online-prestige-rate span').first().text() || 0);

            // Длительность: из TMDB, иначе из «чч:мм» Lampac
            var mins = e.run || 0;
            if (!mins && !season) mins = (st.details || {}).runtime || 0;
            if (!mins && time && !/^[0:\s]*$/.test(time)) {
                var tp = time.split(':').map(function (x) { return parseInt(x, 10) || 0; });
                mins = tp[0] * 60 + (tp[1] || 0);
            }

            var date = e.date ? fmtDate(e.date) : '';
            // У фильма — дата выхода из TMDB
            if (!date && isMovie && st.details && st.details.release_date) date = fmtDate(st.details.release_date);
            if (!date) {
                el.find('.online-prestige__info > span').each(function () {
                    var s = $(this).text();
                    if (/\d{4}/.test(s) && s.length < 30) date = s;
                });
            }

            el.find('.mobui-ep__se').text(season && num ? 'S' + season + '•E' + num : '').toggle(!!(season && num));
            el.find('.mobui-ep__time').text(mins ? fmtClock(mins) : '').toggle(!!mins);
            el.find('.mobui-ep__badges').html((quality ? badge(quality) : '') + (rate ? rating(rate.toFixed(1)) : ''));
            el.find('.mobui-ep__date').html(metaLine([date, mins ? fmtDur(mins) : '']));
            el.find('.mobui-ep__title').text(title);
            var d = st.desc[key];
            // У фильма вместо описания серии — слоган
            if (!d && isMovie && st.details && st.details.tagline) d = st.details.tagline;
            el.find('.mobui-ep__descr').text(d || '').toggle(!!d);

            var state = el.find('.mobui-ep__state');
            if (seen) state.empty();
            else if (pct > 0) {
                var left = mins ? Math.max(1, Math.round(mins * (100 - pct) / 100)) : 0;
                state.html('<div class="mobui-ep__bar"><div style="width:' + Math.min(100, pct) + '%"></div></div>' +
                    (left ? '<span class="mobui-ep__left">' + esc(t('o_left').replace('{n}', fmtDur(left))) + '</span>' : ''));
            } else state.empty();
            // В сетке та же шкала — на кадре, под временем
            var started = !seen && pct > 0;
            el.find('.mobui-ep__pct').text(started ? Math.round(pct) + '%' : '').toggle(started);
            el.find('.mobui-ep__eye').toggle(started);
            el.find('.mobui-ep__ibar').toggle(started).children().css('width', Math.min(100, pct) + '%');
            el.toggleClass('mobui-ep--seen', seen).toggleClass('mobui-ep--started', started);
        },

        // Номер сериала на TMDB: у карточек не из TMDB (CUB-каталог, свои каталоги приложений)
        // он лежит в tmdb_id — так же решает и сам Lampac
        tmdbId: function (m) {
            if (!m) return 0;
            if (['cub', 'tmdb'].indexOf(m.source || 'tmdb') === -1 && m.tmdb_id) return m.tmdb_id;
            return m.id;
        },

        // Сезон TMDB → данные серий под номерами источника (srcSeason:номер).
        // offset — сколько серий в предыдущих сезонах TMDB, если источник нумерует сквозь все сезоны
        fillSeason: function (object, srcSeason, offset, json) {
            var st = object.mobuiOnline;
            st.still = st.still || {};
            st.name = st.name || {};
            var eps = json.episodes || [];
            // У части аниме (One Piece) TMDB и в поздних сезонах держит сквозные номера: 62, 63…
            var absolute = offset > 0 && eps.length && eps[0].episode_number > 1;
            var missing = [];
            eps.forEach(function (e) {
                var n = absolute ? e.episode_number : offset + e.episode_number;
                var k = srcSeason + ':' + n;
                if (e.overview) st.desc[k] = e.overview;
                if (e.name && !genericEpTitle(e.name)) st.name[k] = e.name;
                if (!e.overview || !st.name[k]) missing.push(k);
                st.epi[k] = { date: e.air_date || '', vote: e.vote_average || 0, run: e.runtime || 0 };
                if (e.still_path && offset > 0) st.still[k] = e.still_path;
            });
            EPI[st.movie.id] = st.epi;
            return { absolute: absolute, missing: missing };
        },

        // Описаний на языке интерфейса нет (на TMDB по-украински их часто нет) — берём английские
        english: function (object, path, srcSeason, offset, absolute) {
            var st = object.mobuiOnline, self = this;
            // Язык запросов к TMDB — отдельная настройка Lampa (tmdb_lang), не язык интерфейса
            var lang = String(Lampa.Storage.get('tmdb_lang', '') || Lampa.Storage.get('language', 'ru') || '');
            if (lang === 'en' || !Lampa.TMDB || !Lampa.TMDB.api || !Lampa.TMDB.key) return;
            try {
                $.getJSON(Lampa.TMDB.api(path + '?api_key=' + Lampa.TMDB.key() + '&language=en'), function (json) {
                    var got = false;
                    (json.episodes || []).forEach(function (e) {
                        var n = absolute ? e.episode_number : offset + e.episode_number;
                        var k = srcSeason + ':' + n;
                        if (!st.desc[k] && e.overview) { st.desc[k] = e.overview; got = true; }
                        st.name = st.name || {};
                        if (!st.name[k] && e.name && !genericEpTitle(e.name)) { st.name[k] = e.name; got = true; }
                    });
                    if (got) self.sync(object);
                });
            } catch (e) { }
        },

        tmdbSeason: function (object, tid, tmdbSeason, done) {
            try {
                Lampa.Api.sources.tmdb.get('tv/' + tid + '/season/' + tmdbSeason, {}, function (json) { done(json || {}); }, function () { done(null); });
            } catch (e) { done(null); }
        },

        descr: function (object, season, maxEp) {
            var st = object.mobuiOnline;
            var self = this;
            var tid = this.tmdbId(st.movie);
            st.seasonsAsked = st.seasonsAsked || {};
            st.tmdbCount = st.tmdbCount || {};

            if (!st.seasonsAsked[season]) {
                st.seasonsAsked[season] = true;
                this.tmdbSeason(object, tid, season, function (json) {
                    st.seasonDone = st.seasonDone || {};
                    st.seasonDone[season] = true;
                    if (json) {
                        st.tmdbCount[season] = (json.episodes || []).length;
                        var r = self.fillSeason(object, season, 0, json);
                        if (r.missing.length) self.english(object, 'tv/' + tid + '/season/' + season, season, 0, false);
                    }
                    self.sync(object);
                });
                return;
            }

            // Сквозная нумерация: у источника в 1-м сезоне серий больше, чем в 1-м сезоне TMDB
            // (аниме вроде One Piece: 1100+ серий одним списком, а на TMDB — 20+ сезонов по аркам).
            // Серию 62 и дальше ищем в следующих сезонах TMDB, по одному сезону за раз.
            // Другая озвучка может покрывать другие серии — догружаем недостающие сезоны
            if (season !== 1 || !st.tmdbCount[1] || !(maxEp > st.tmdbCount[1])) return;
            st.absMax = Math.max(st.absMax || 0, maxEp);
            if (st.abs) { this.absPump(object, tid); return; }
            st.abs = { list: null, asked: {}, queue: [], busy: false };
            try {
                Lampa.Api.sources.tmdb.get('tv/' + tid, {}, function (show) {
                    var list = ((show && show.seasons) || []).filter(function (x) { return x.season_number > 0; })
                        .sort(function (a, b) { return a.season_number - b.season_number; });
                    var offset = 0;
                    st.abs.list = list.map(function (x) { var o = { n: x.season_number, offset: offset }; offset += x.episode_count || 0; return o; });
                    self.absPump(object, tid);
                }, function () { });
            } catch (e) { }
        },

        absPump: function (object, tid) {
            var st = object.mobuiOnline, self = this, A = st.abs;
            if (!A || !A.list) return;
            A.list.forEach(function (q) {
                if (q.n > 1 && q.offset < st.absMax && !A.asked[q.n]) { A.asked[q.n] = true; A.queue.push(q); }
            });
            if (A.busy) return;
            var next = function () {
                var q = A.queue.shift();
                if (!q) { A.busy = false; return; }
                A.busy = true;
                self.tmdbSeason(object, tid, q.n, function (json) {
                    if (json) {
                        var r = self.fillSeason(object, 1, q.offset, json);
                        if (r.missing.length) self.english(object, 'tv/' + tid + '/season/' + q.n, 1, q.offset, r.absolute);
                        self.sync(object);
                    }
                    next();
                });
            };
            next();
        }
    };

    // Окно выбора Lampa: кнопка закрытия как у шторки уведомлений
    var SelectBox = {
        // Плейлист плеера по макету «Online - Player (Playlist)»: кадр со временем и шкалой,
        // рейтинг и дата, название. Просмотрено (от 90%) — строка приглушена, вместо даты «Просмотрено»
        playlist: function (box) {
            var title = box.find('.selectbox__title').text().trim();
            if (title !== Lampa.Lang.translate('player_playlist')) return;
            var list = [];
            try { list = (Lampa.PlayerPlaylist.get && Lampa.PlayerPlaylist.get()) || []; } catch (e) { }
            if (!list.length) return;
            box.addClass('mobui-pl');

            var fetched = SelectBox.plFetched || (SelectBox.plFetched = {});
            box.find('.selectbox-item').each(function (i) {
                var item = list[i];
                if (!item) return;
                var el = $(this);
                var tl = item.timeline || {};
                try { if (tl.hash) tl = Lampa.Timeline.view(tl.hash) || tl; } catch (e) { }
                var pct = Math.max(0, Math.min(100, tl.percent || 0));
                // Текущая серия: сохранённый процент отстаёт, пока она играет — берём из самого видео
                if (item.selected) {
                    try {
                        var v = document.querySelector('.player video');
                        if (v && v.duration > 0) pct = Math.max(pct, Math.min(100, v.currentTime / v.duration * 100));
                    } catch (x) { }
                }
                var sn = parseInt(item.season, 10) || 0, en = parseInt(item.episode, 10) || 0;
                var cid = String((item.timeline && item.timeline.card) || '').replace(/^\D+_/, '');
                // Досмотренную серию Lampa часто хранит с отметкой «просмотрено», а не 90%+ —
                // берём решение страницы онлайна, если оно есть
                var known = (SEEN[cid] || {})[sn + ':' + en];
                if (known && !item.selected) pct = Math.max(pct, known.pct || 0);
                var e = ((EPI[cid] || {})[sn + ':' + en]) || {};
                var seen = pct > 0 && pct >= doneAt(tl.duration > 0 ? tl.duration / 60 : (e.run || 0)) || !!(known && known.seen && !item.selected);

                // Данных серии ещё нет (открыли плеер не с нашей страницы) — догружаем сезон из TMDB
                if (cid && sn && !e.date && !fetched[cid + ':' + sn]) {
                    fetched[cid + ':' + sn] = true;
                    try {
                        Lampa.Api.sources.tmdb.get('tv/' + cid + '/season/' + sn, {}, function (json) {
                            var map = EPI[cid] || (EPI[cid] = {});
                            (json.episodes || []).forEach(function (x) {
                                map[sn + ':' + x.episode_number] = { date: x.air_date || '', vote: x.vote_average || 0, run: x.runtime || 0 };
                            });
                            box.find('.selectbox-item').removeData('mobuiPl');
                            SelectBox.playlist(box);
                        });
                    } catch (x) { }
                }

                var secs = tl.duration > 0 ? Math.round(tl.duration) : (e.run || 0) * 60;
                var mins = Math.round(secs / 60);
                var time = mins ? (mins >= 60 ? Math.floor(mins / 60) + ':' + pad2(mins % 60) + ':00' : mins + ':00') : '';
                var stamp = [seen, Math.round(pct), e.date, e.vote, time].join('|');
                if (el.data('mobuiPl') === stamp) return;
                el.data('mobuiPl', stamp);

                el.children(':not(.mobui-pl__row)').addClass('mobui-pl__hidden');
                el.find('.mobui-pl__row').remove();
                var right = seen
                    ? '<span class="mobui-pl__seen">' + icon('eye') + '<span>' + esc(t('o_seen')) + '</span></span>'
                    : (e.date ? '<span class="mobui-pl__date">' + esc(fmtDate(e.date)) + '</span>' : '');
                el.append('<div class="mobui-pl__row">' +
                    '<div class="mobui-pl__thumb">' + (item.thumbnail ? '<img src="' + esc(item.thumbnail) + '" alt="">' : '') +
                        (time ? '<span class="mobui-badge mobui-pl__time">' + esc(time) + '</span>' : '') +
                        (pct > 0 && !seen ? '<div class="mobui-pl__bar"><div style="width:' + pct + '%"></div></div>' : '') +
                    '</div>' +
                    '<div class="mobui-pl__info">' +
                        '<div class="mobui-pl__top">' + (e.vote ? rating(e.vote.toFixed(1)) : '<span></span>') + right + '</div>' +
                        '<div class="mobui-pl__title">' + esc(item.title || '') + '</div>' +
                    '</div></div>');
                el.toggleClass('mobui-pl--seen', seen).toggleClass('mobui-pl--started', pct > 0 && !seen);
            });
        },

        init: function () {
            var self = this;
            if (!window.MutationObserver) return;
            new MutationObserver(function () {
                if (document.body.classList.contains('selectbox--open')) self.decorate();
                else self.pick = null;
            }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
        },

        decorate: function () {
            var self = this;
            var box = $('.selectbox').eq(0);

            // Пункты и замки могут дорисовываться уже после открытия
            if (box.length && !this.watch) {
                this.watch = new MutationObserver(function () {
                    if (document.body.classList.contains('selectbox--open')) self.decorate();
                });
                this.watch.observe(box[0], { childList: true, subtree: true });
            }

            // Рамка отдельным слоем поверх всего: на iOS прокручиваемый список перекрывал правую сторону
            var content = box.find('.selectbox__content');
            if (content.length && !content.children('.mobui-sheet__border').length) content.append('<div class="mobui-sheet__border"></div>');

            var head = box.find('.selectbox__head');
            if (head.length && !head.find('.mobui-sheet__close').length) {
                var btn = $('<div class="mobui-sheet__close">' + icon('close') + '</div>');
                head.append(btn);
                onTap(btn, function () { try { Lampa.Select.close(); } catch (e) { } });
            }

            // Шторки онлайна (источник, сезон, озвучка): выбранный пункт подсвечен и с галочкой,
            // у источника — бейдж качества и точка «работает»
            var pick = this.pick;
            // Любая шторка с одиночным выбором (настройки и пр.) — в том же виде, что шторки онлайна
            // Кроме списков с картинками (плейлист плеера): там текущая серия не выделяется плашкой — его перерисуем отдельно
            if (!pick && box.find('.selectbox-item').length && !box.find('.selectbox-item__checkbox').length && !box.find('.selectbox-item img').length) pick = {};
            box.toggleClass('mobui-select--pick', !!pick);
            if (pick) {
                box.find('.selectbox-item').each(function (i) {
                    var el = $(this);
                    if (el.data('mobuiPick')) return;
                    el.data('mobuiPick', 1);
                    var q = pick.badges && pick.badges[i];
                    if (q) el.find('.selectbox-item__title').prepend(badge(q, 'mobui-select__q'));
                    if (pick.dots) {
                        el.append('<i class="mobui-dot"></i>');
                        el.toggleClass('mobui-off', !pick.dots[i]);
                    }
                    el.append('<i class="mobui-select__check">' + icon('circle-check') + '</i>');
                });
            }

            this.playlist(box);

            // Меню «Ещё» плеера: огромные спрайты Lampa меняем на иконки Lucide того же размера, что в меню и настройках
            var PL = { 'sprite-hd': 'pl-quality', 'sprite-player-flow': 'pl-flow', 'sprite-player-subtitles': 'pl-subs',
                'sprite-player-voice': 'pl-tracks', 'sprite-player-info': 'pl-info', 'sprite-player-settings': 'pl-settings',
                'sprite-player-pip': 'pl-pip', 'sprite-player-volume': 'pl-volume' };
            box.find('.selectbox-item__icon use').each(function () {
                var id = (this.getAttribute('xlink:href') || this.getAttribute('href') || '').replace('#', '');
                var svg = $(this).closest('svg');
                if (PL[id] && svg.length) svg.replaceWith(icon(PL[id]));
            });

            // Флажки — как в редакторе меню, замок — из Lucide
            box.find('.selectbox-item__checkbox').each(function () {
                if (!this.querySelector('svg')) this.innerHTML = icon('checkbox-on') + icon('checkbox-off');
            });
            box.find('.selectbox-item__lock').each(function () {
                if (!this.getAttribute('data-mobui')) {
                    this.setAttribute('data-mobui', '1');
                    this.innerHTML = icon('lock');
                }
            });
        }
    };

    // Долгое нажатие на карточку: пока палец держит её, карточка чуть увеличивается
    // и отбрасывает тень — видно, что сейчас откроется меню действий
    /* ------------------------------------------------------------------ */
    /* Избранное: вкладки «Закладки / Нравится / Позже», в каждой —        */
    /* ряды «Фильмы» и «Сериалы» с кнопкой «Все»                            */
    /* ------------------------------------------------------------------ */

    // Данные — списки самой Lampa (Favorite: book, like, wath), карточки — её же (Maker.make('Card')),
    // с её меню по долгому нажатию и значками «в закладках / нравится / позже».
    // Наше — только раскладка страницы. Нет Maker (старая Lampa) — остаётся её страница «Избранное»
    var FAV_TYPES = ['book', 'like', 'wath'];

    function FavPage(object) {
        var self = this;
        var html = $('<div class="mobui-fav"></div>');
        var scroll = null, cards = [];

        this.create = function () {
            scroll = new Lampa.Scroll({ mask: true, over: true, step: 300 });
            html.append(scroll.render());
            this.build();
            return this.render();
        };

        this.list = function (type) {
            try { return (Lampa.Favorite.get({ type: type }) || []).filter(function (c) { return c && c.id; }); } catch (e) { return []; }
        };

        this.clear = function () {
            cards.forEach(function (c) { try { c.destroy(); } catch (e) { } });
            cards = [];
            scroll.clear();
        };

        this.build = function () {
            this.clear();
            var body = $('<div class="mobui-fav__body"></div>');
            var counts = {}, total = 0;
            FAV_TYPES.forEach(function (tp) { counts[tp] = self.list(tp).length; total += counts[tp]; });

            if (!total) {
                var empty = $('<div class="mobui-fav__empty">' +
                    '<div class="mobui-fav__empty-t">' + esc(t('fav_empty_t')) + '</div>' +
                    '<div class="mobui-fav__empty-d">' + esc(t('fav_empty_d')) + '</div>' +
                    '<div class="mobui-btn mobui-btn--white mobui-fav__update selector">' + icon('refresh') + '<span>' + esc(t('fav_update')) + '</span></div>' +
                  '</div>');
                onTap(empty.find('.mobui-fav__update'), function () { self.refresh($(this)); });
                body.append(empty);
                html.addClass('mobui-fav--empty');
                scroll.append(body);
                return;
            }
            html.removeClass('mobui-fav--empty');

            var cur = Lampa.Storage.get('mobui_fav_tab', 'book');
            if (FAV_TYPES.indexOf(cur) < 0 || !counts[cur]) cur = FAV_TYPES.filter(function (tp) { return counts[tp]; })[0] || 'book';

            var tabs = $('<div class="mobui-fav__tabs"></div>');
            // Пустые списки — без чипа
            FAV_TYPES.forEach(function (tp) {
                if (!counts[tp]) return;
                var tab = $('<div class="mobui-fav__tab selector' + (tp === cur ? ' on' : '') + '"><span>' + esc(Lampa.Lang.translate('title_' + tp)) + '</span><b>' + counts[tp] + '</b></div>');
                onTap(tab, function () { Lampa.Storage.set('mobui_fav_tab', tp); self.build(); });
                tabs.append(tab);
            });
            body.append(tabs);

            var items = this.list(cur);
            var groups = [
                { media: 'movies', title: Lampa.Lang.translate('menu_movies'), list: items.filter(function (c) { return !isSeries(c); }) },
                { media: 'tv', title: Lampa.Lang.translate('menu_tv'), list: items.filter(function (c) { return isSeries(c); }) }
            ];

            groups.forEach(function (g) {
                if (!g.list.length) return;
                var sec = $('<div class="mobui-fav__sec">' +
                    '<div class="mobui-fav__head"><div class="mobui-fav__title">' + esc(g.title) + ' <span>' + g.list.length + '</span></div>' +
                    // «Все» — когда карточки не помещаются на экран (больше двух)
                    (g.list.length > 2 ? '<div class="mobui-fav__all selector"><span>' + esc(t('all')) + '</span>' + icon('chevron-right') + '</div>' : '') + '</div>' +
                    '<div class="mobui-fav__row"></div></div>');
                onTap(sec.find('.mobui-fav__all'), function () {
                    Lampa.Activity.push({ url: '', component: 'favorite', type: cur, filter: g.media, page: 1,
                        title: Lampa.Lang.translate('title_' + cur) + ' - ' + g.title });
                });
                var row = sec.find('.mobui-fav__row');
                g.list.slice(0, 20).forEach(function (data) {
                    var el = self.card(data);
                    if (el) row.append(el);
                });
                body.append(sec);
            });

            scroll.append(body);
            // Карточки грузят постер, когда «видны»
            cards.forEach(function (c) { try { c.visible(); } catch (e) { } });
        };

        // «Обновить»: иконка крутится, пока идёт загрузка. С аккаунтом CUB — забираем закладки
        // с сервера (механизм Lampa), без него — просто перечитываем списки. Не меньше 0,6 с,
        // чтобы было видно, что нажатие сработало
        this.refresh = function (btn) {
            if (btn.hasClass('mobui-busy')) return;
            btn.addClass('mobui-busy');
            var t0 = Date.now(), done = false;
            var finish = function () {
                if (done) return;
                done = true;
                setTimeout(function () { btn.removeClass('mobui-busy'); self.build(); }, Math.max(0, 600 - (Date.now() - t0)));
            };
            try {
                var A = Lampa.Account;
                if (A && A.Permit && A.Permit.sync && A.Bookmarks && typeof A.Bookmarks.update === 'function') {
                    A.Bookmarks.update(finish);
                    setTimeout(finish, 10000);
                    return;
                }
            } catch (e) { }
            finish();
        };

        this.card = function (raw) {
            var data = $.extend(true, {}, raw);
            var opened = 0;
            var open = function () {
                if (Date.now() - opened < 800) return;
                opened = Date.now();
                Lampa.Activity.push({ url: data.url || '', component: 'full', id: data.id, method: isSeries(data) ? 'tv' : 'movie', card: data, source: data.source || 'tmdb' });
            };
            data.params = { emit: { onEnter: open } };
            try {
                var c = Lampa.Maker.make('Card', data);
                c.create();
                cards.push(c);
                var el = c.render(true);
                // На телефоне Lampa сама нажатие в hover:enter не превращает — слушаем клик
                // (долгое нажатие с меню Lampa работает через CardPress)
                el.addEventListener('click', function () { open(); });
                return el;
            } catch (e) { return null; }
        };

        this.start = function () {
            // Вернулись на страницу (из «Все» или карточки) — списки могли измениться
            if (this.started) this.build();
            this.started = true;
            var Nav = window.Navigator && window.Navigator.canmove ? window.Navigator : (Lampa.Navigator || null);
            var mv = function (d) { try { if (Nav && Nav.canmove(d)) { Nav.move(d); return true; } } catch (e) { } return false; };
            Lampa.Controller.add('content', {
                link: this,
                toggle: function () {
                    Lampa.Controller.collectionSet(scroll.render());
                    Lampa.Controller.collectionFocus(false, scroll.render());
                },
                up: function () { if (!mv('up')) Lampa.Controller.toggle('head'); },
                down: function () { mv('down'); },
                left: function () { if (!mv('left')) Lampa.Controller.toggle('menu'); },
                right: function () { mv('right'); },
                back: function () { Lampa.Activity.backward(); }
            });
            Lampa.Controller.toggle('content');
        };

        this.pause = function () { };
        this.stop = function () { };
        this.render = function () { return html; };
        this.destroy = function () {
            this.clear();
            try { scroll.destroy(); } catch (e) { }
            html.remove();
        };
    }

    var Favorites = {
        init: function () {
            if (!Lampa.Maker || !Lampa.Maker.make || !Lampa.Component || !Lampa.Scroll) return;
            // Страница «Избранное» Lampa (из меню, таба, «Назад») открывается внутри Lampa, мимо
            // Lampa.Activity.push, — поэтому подменяем сам компонент bookmarks на наш
            Lampa.Component.add('bookmarks', FavPage);
            Lampa.Component.add('mobui_favorites', FavPage);

        }
    };

    var CardPress = {
        init: function () {
            var timer, card = null, sx = 0, sy = 0;
            var opt = { capture: true, passive: true };

            var release = function () {
                clearTimeout(timer);
                if (card) card.classList.remove('mobui-press');
                card = null;
            };

            // Серии онлайна: своё долгое нажатие. Lampa отменяет его на любом touchmove,
            // а iOS шлёт их даже от дрожания пальца — меню открывалось через раз
            var lp = null, lpEl = null, eatClick = 0;
            var lpClear = function () { clearTimeout(lp); lp = null; lpEl = null; };
            window.addEventListener('click', function (e) {
                if (Date.now() - eatClick > 800) return;
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
            }, true);

            document.addEventListener('touchstart', function (e) {
                lpClear();
                var ep = e.target && e.target.closest && e.target.closest('.online-prestige.mobui-ep.selector');
                if (ep) {
                    lpEl = ep;
                    lp = setTimeout(function () {
                        if (!lpEl) return;
                        var el = lpEl;
                        lpClear();
                        el.long_time = Date.now() + 2000; // родной таймер Lampa не сработает повторно
                        eatClick = Date.now();
                        var ev = document.createEvent('Event');
                        ev.initEvent('hover:long', false, true);
                        el.dispatchEvent(ev);
                    }, 550);
                }
                release();
                var t = e.target && e.target.closest && e.target.closest('.card, .mobui-ep');
                var p = e.touches && e.touches[0];
                if (!t || !p) return;
                sx = p.clientX; sy = p.clientY;
                timer = setTimeout(function () { card = t; t.classList.add('mobui-press'); }, 200);
            }, opt);

            document.addEventListener('touchmove', function (e) {
                var p = e.touches && e.touches[0];
                if (p && (Math.abs(p.clientX - sx) > 10 || Math.abs(p.clientY - sy) > 10)) { release(); lpClear(); }
            }, opt);

            document.addEventListener('touchend', function () { release(); lpClear(); }, opt);
            document.addEventListener('touchcancel', function () { release(); lpClear(); }, opt);
        }
    };

    // Защита от ложных нажатий при прокрутке. iOS отдаёт click, если палец почти
    // не сдвинулся, а также когда касанием останавливают инерцию прокрутки — и карточка
    // открывается сама. Гасим такой click до того, как его увидит Lampa:
    //  - палец за касание сдвинулся больше чем на 10px;
    //  - касание пришлось на прокрутку, которая ещё идёт (инерция), или сразу после свайпа
    var TapGuard = {
        init: function () {
            var sx = 0, sy = 0, moved = false, block = false;
            var lastScroll = 0, lastSwipe = 0, touchEnd = 0;
            var opt = { capture: true, passive: true };

            document.addEventListener('scroll', function () { lastScroll = Date.now(); }, opt);

            document.addEventListener('touchstart', function (e) {
                var p = e.touches && e.touches[0];
                if (!p) return;
                var now = Date.now();
                sx = p.clientX; sy = p.clientY; moved = false;
                block = now - lastScroll < 120 || now - lastSwipe < 300;
            }, opt);

            document.addEventListener('touchmove', function (e) {
                var p = e.touches && e.touches[0];
                if (!p || moved) return;
                if (Math.abs(p.clientX - sx) > 10 || Math.abs(p.clientY - sy) > 10) moved = true;
            }, opt);

            document.addEventListener('touchend', function () {
                touchEnd = Date.now();
                if (moved) { block = true; lastSwipe = touchEnd; }
            }, opt);

            window.addEventListener('click', function (e) {
                if (!block || Date.now() - touchEnd > 700) return;
                // Поля ввода не трогаем: им нужен фокус
                if (e.target && e.target.closest && e.target.closest('input, textarea')) return;
                // Таб-бар и шапка не прокручиваются вместе со страницей, а «прокрутку» перед нажатием
                // часто делает сам плагин (держит страницу на месте) — их нажатие не глушим,
                // иначе таб срабатывал не с первого раза. Свайп по ним самим — по-прежнему не нажатие
                if (!moved && e.target && e.target.closest && e.target.closest('.mobui-tabbar, .mobui-head')) return;
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
            }, true);
        }
    };

    /* ------------------------------------------------------------------ */
    /* Лента уведомлений (вместо уведомлений CUB)                          */
    /* ------------------------------------------------------------------ */

    // Три вида событий:
    //  1) фильм вышел в качестве (новинки проката и фильмы из закладок);
    //  2) новый сериал вышел в качестве, если его ещё не смотрели;
    //  3) у сериала из истории вышли новые серии после той, на которой остановились.
    // Качество — из того же модуля, что и бейджи на постерах (Alloha + JacRed).
    // Логика новых серий взята из плагина new_episodes (uahorizon26/series)
    var Feed = {
        KEY: 'mobui_feed_v3',
        INFO_KEY: 'mobui_feed_tv',
        TTL: 30 * 60 * 1000,
        GOOD: ['HD', 'FHD', '4K'],
        data: null,
        tvinfo: null,
        busy: false,
        first: true,

        load: function () {
            if (this.data) return;
            try { this.data = JSON.parse(localStorage.getItem(this.KEY) || 'null'); } catch (e) { }
            if (!this.data || !this.data.items) this.data = { items: {}, seen: {}, known: {}, base: false };
            if (!this.data.known) this.data.known = {};
            try { localStorage.removeItem('mobui_feed'); localStorage.removeItem('mobui_feed_v2'); } catch (e) { }
            try { this.tvinfo = JSON.parse(localStorage.getItem(this.INFO_KEY) || '{}') || {}; } catch (e) { this.tvinfo = {}; }
        },

        save: function () {
            var items = this.data.items;
            var keys = Object.keys(items);
            if (keys.length > 60) {
                keys.sort(function (a, b) { return items[b].time - items[a].time; });
                keys.slice(60).forEach(function (k) { delete items[k]; });
            }
            var known = this.data.known, old = Date.now() - 90 * 24 * 3600 * 1000;
            Object.keys(known).forEach(function (k) { if (known[k] < old) delete known[k]; });
            try { localStorage.setItem(this.KEY, JSON.stringify(this.data)); } catch (e) { }
            try { localStorage.setItem(this.INFO_KEY, JSON.stringify(this.tvinfo)); } catch (e) { }
        },

        init: function () {
            var self = this;
            this.load();

            setTimeout(function () { self.refresh(); }, 4000);
            setInterval(function () { self.refresh(); }, 15 * 60 * 1000);

            // После просмотра серии/фильма пересчитываем (просмотренное уходит из ленты)
            try { Lampa.Player.listener.follow('destroy', function () { setTimeout(function () { self.prune(); }, 800); }); } catch (e) { }
        },

        // Карточка без лишнего: хранится в localStorage
        slim: function (c) {
            return {
                id: c.id, title: c.title, name: c.name, original_title: c.original_title, original_name: c.original_name,
                poster_path: c.poster_path, backdrop_path: c.backdrop_path, vote_average: c.vote_average,
                release_date: c.release_date, first_air_date: c.first_air_date, genre_ids: c.genre_ids,
                number_of_seasons: c.number_of_seasons, overview: c.overview || '', source: 'tmdb'
            };
        },

        history: function () {
            try { return Lampa.Favorite.get({ type: 'history' }) || []; } catch (e) { return []; }
        },

        inHistory: function (card) {
            return this.history().some(function (h) { return h.id === card.id && isSeries(h) === isSeries(card); });
        },

        started: function (card) {
            try { return !!Lampa.Timeline.watched(card); } catch (e) { return false; }
        },

        add: function (key, item) {
            var ex = this.data.items[key];
            if (ex) return false;
            item.time = Date.now();
            this.data.items[key] = item;
            return true;
        },

        // Фильм/сериал в качестве — уведомляем один раз и только о том, что появилось
        // после первой проверки (вышел в качестве позже или новинка добавилась в список)
        fresh: function (key, item) {
            var known = this.data.known;
            if (known[key]) return;
            known[key] = Date.now();
            if (this.data.base) this.add(key, item);
        },

        unread: function () {
            var self = this;
            this.load();
            return Object.keys(this.data.items).filter(function (k) { return !self.data.seen[k]; }).length;
        },

        list: function () {
            var items = this.data.items;
            // Новее — выше; найденные за одну проверку: новые серии, потом фильмы, потом сериалы
            var rank = { episode: 0, movie: 1, series: 2, continue: 3 };
            return Object.keys(items).map(function (k) { items[k].key = k; return items[k]; })
                .sort(function (a, b) {
                    var d = Math.floor(b.time / 600000) - Math.floor(a.time / 600000);
                    return d || (rank[a.type] - rank[b.type]) || (b.time - a.time);
                });
        },

        markSeen: function () {
            var self = this;
            Object.keys(this.data.items).forEach(function (k) { self.data.seen[k] = 1; });
            // Старые отметки о прочтении, которых уже нет в ленте, не храним
            Object.keys(this.data.seen).forEach(function (k) { if (!self.data.items[k]) delete self.data.seen[k]; });
            this.save();
            Header.updateBell();
        },

        // Убираем то, что уже смотрят
        prune: function () {
            var self = this;
            var items = this.data.items;
            Object.keys(items).forEach(function (k) {
                var it = items[k];
                if (it.type === 'movie' && self.started(it.card)) delete items[k];
                if (it.type === 'series' && self.inHistory(it.card)) delete items[k];
                if (it.type === 'episode' || it.type === 'continue') {
                    var info = self.tvinfo[it.card.id];
                    var r = info ? self.calc(it.card, info) : null;
                    if (!r) delete items[k];
                    else if (it.type === 'continue') { it.next = r.next; it.n = r.n; }
                }
            });
            this.save();
            Header.updateBell();
        },

        refresh: function () {
            if (this.busy) return;
            this.busy = true;

            var self = this;
            var before = this.unread();
            var jobs = 3;
            var done = function () {
                if (--jobs) return;
                self.busy = false;
                // Первая проверка только запоминает, что уже есть в качестве: это не новость
                self.data.base = true;
                self.save();
                self.prune();
                var now = self.unread();
                if (now > before) self.toast(now - before);
                self.first = false;
            };

            this.movies(done);
            this.series(done);
            this.episodes(done);
        },

        tmdb: function (method, ok) {
            try { Lampa.Api.sources.tmdb.get(method, {}, ok, function () { ok({}); }); }
            catch (e) { ok({}); }
        },

        range: function (days) {
            var d = new Date();
            var to = d.toISOString().slice(0, 10);
            d.setDate(d.getDate() - days);
            return { from: d.toISOString().slice(0, 10), to: to };
        },

        // Ждём качество по списку карточек и добавляем те, что вышли в хорошем
        withQuality: function (cards, onGood, done) {
            var self = this;
            var left = cards.length;
            if (!left) return done();

            cards.forEach(function (card) {
                var finished = false;
                var finish = function () { if (finished) return; finished = true; if (--left === 0) done(); };

                Quality.get(card, function (q) {
                    if (self.GOOD.indexOf(q) >= 0) onGood(card, q);
                    finish();
                });

                // Если качество не нашлось, Quality.get колбэк не вызывает — не ждём вечно
                setTimeout(finish, 20000);
            });
        },

        // 1) Фильмы: новинки за ~4 месяца и фильмы из закладок
        movies: function (done) {
            var self = this;
            var r = this.range(120);
            var method = 'discover/movie?sort_by=popularity.desc&primary_release_date.gte=' + r.from +
                '&primary_release_date.lte=' + r.to + '&vote_count.gte=30';

            this.tmdb(method, function (json) {
                var cards = (json.results || []).slice(0, 12);

                try {
                    ['book', 'wath', 'like'].forEach(function (type) {
                        (Lampa.Favorite.get({ type: type }) || []).forEach(function (c) {
                            if (!isSeries(c) && c.id && !cards.some(function (x) { return x.id === c.id; })) cards.push(c);
                        });
                    });
                } catch (e) { }

                cards = cards.filter(function (c) { return c.poster_path && !self.started(c); }).slice(0, 30);

                self.withQuality(cards, function (card, q) {
                    self.fresh('m' + card.id, { type: 'movie', card: self.slim(card), quality: q });
                }, done);
            });
        },

        // 2) Новые сериалы, которые ещё не смотрели
        series: function (done) {
            var self = this;
            var r = this.range(120);
            var method = 'discover/tv?sort_by=popularity.desc&first_air_date.gte=' + r.from +
                '&first_air_date.lte=' + r.to + '&vote_count.gte=20&without_genres=10763,10764,10767';

            this.tmdb(method, function (json) {
                var cards = (json.results || []).filter(function (c) {
                    return c.poster_path && !self.inHistory(c);
                }).slice(0, 12);

                self.withQuality(cards, function (card, q) {
                    self.fresh('s' + card.id, { type: 'series', card: self.slim(card), quality: q });
                }, done);
            });
        },

        // 3) Новые серии у сериалов из истории
        episodes: function (done) {
            var self = this;
            var list = this.history().filter(isSeries).slice(0, 40);
            var need = list.filter(function (c) {
                var i = self.tvinfo[c.id];
                return !i || Date.now() - i.ts > self.TTL;
            });

            var idx = 0, active = 0;

            var finish = function () {
                list.forEach(function (card) {
                    var info = self.tvinfo[card.id];
                    var r = info ? self.calc(card, info) : null;
                    var last = info ? info.last.s + 'x' + info.last.e : '';

                    // Новая серия — только у сериалов, которые ещё выходят, и только если
                    // она вышла после того, как мы начали следить за сериалом
                    var fresh = r && info.ongoing && info.known && info.known !== last;

                    if (fresh) {
                        delete self.data.items['c' + card.id];
                        self.add('e' + card.id + '_' + last, { type: 'episode', card: self.slim(card), ep: last, next: r.next, n: r.n, last: info.lastEp });
                    }
                    // Иначе, если есть непросмотренные вышедшие серии — «Продолжить просмотр».
                    // Одна запись на сериал: серия в ней обновляется, но заново не всплывает
                    else if (r && !self.data.items['e' + card.id + '_' + last]) {
                        var c = self.data.items['c' + card.id];
                        if (c) { c.next = r.next; c.n = r.n; }
                        else self.add('c' + card.id, { type: 'continue', card: self.slim(card), next: r.next, n: r.n });
                    }
                    else if (!r) delete self.data.items['c' + card.id];

                    if (info) info.known = last;
                });
                done();
            };

            var pump = function () {
                if (idx >= need.length && !active) return finish();
                while (active < 3 && idx < need.length) (function (card) {
                    idx++; active++;
                    self.tmdb('tv/' + card.id, function (j) {
                        if (j && j.last_episode_to_air) {
                            var prev = self.tvinfo[card.id] || {};
                            var le = j.last_episode_to_air;
                            self.tvinfo[card.id] = {
                                ts: Date.now(),
                                known: prev.known,
                                ongoing: !!(j.in_production || /returning|production|planned/i.test(j.status || '')),
                                lastEp: { name: le.name || '', overview: le.overview || '' },
                                last: { s: j.last_episode_to_air.season_number, e: j.last_episode_to_air.episode_number },
                                seasons: (j.seasons || []).filter(function (s) { return s.season_number > 0; })
                                    .map(function (s) { return { n: s.season_number, c: s.episode_count || 0 }; })
                            };
                        }
                        else if (self.tvinfo[card.id]) self.tvinfo[card.id].ts = Date.now();
                        active--;
                        pump();
                    });
                })(need[idx]);
            };

            pump();
        },

        // Где продолжать — то же правило, что у карточки на главной (resumeAt).
        // Уведомление есть, если эта серия уже вышла; n — сколько вышедших серий впереди, включая её
        calc: function (card, info) {
            var S = info.seasons.slice().sort(function (a, b) { return a.n - b.n; });
            var L = info.last;
            var aired = S.filter(function (s) { return s.n <= L.s; }).map(function (s) { return { n: s.n, c: s.n === L.s ? L.e : s.c }; });
            var r = resumeAt(card, aired);
            if (!r || r.done) return null;
            if (r.season > L.s || (r.season === L.s && r.episode > L.e)) return null;

            var n = 0;
            aired.forEach(function (s) {
                if (s.n < r.season) return;
                n += s.n === r.season ? s.c - r.episode + 1 : s.c;
            });
            if (n < 1) return null;

            return { n: n, next: { s: r.season, e: r.episode }, last: L };
        },

        // Для листа уведомлений: в том же виде, что раньше давали уведомления Lampa
        elements: function () {
            return this.list().map(function (it) {
                var card = $.extend({}, it.card);
                var el = { card: card, time: it.time, title: card.title || card.name || '', labels: [], method: it.type === 'movie' ? 'movie' : 'tv', text: card.overview || '' };

                if (it.type === 'movie' || it.type === 'series') card.quality = it.quality;

                if (it.type === 'episode') {
                    var one = it.n === 1 && it.last && it.last.name;
                    el.labels = ['S' + it.next.s, 'E' + it.next.e + (one ? ' - ' + it.last.name : it.n > 1 ? ' +' + (it.n - 1) : '')];
                    if (it.n === 1 && it.last && it.last.overview) el.text = it.last.overview;
                }

                if (it.type === 'continue') {
                    el.labels = [t('feed_continue'), 'S' + it.next.s, 'E' + it.next.e];
                }

                return el;
            });
        },

        // Плашка над табами, в стиле плагина
        toast: function (count) {
            var busy = false;
            try { busy = Lampa.Player.opened && Lampa.Player.opened(); } catch (e) { }
            if (busy) return;

            var items = this.list().filter(function (it) { return !Feed.data.seen[it.key]; });
            if (!items.length) return;

            var text;
            if (count === 1) {
                var it = items[0];
                var name = it.card.title || it.card.name || '';
                text = (it.type === 'continue' ? t('feed_continue') : it.type === 'episode' ? (it.n > 1 ? t('feed_episodes') : t('feed_episode')) : it.type === 'movie' ? t('feed_movie') + ' ' + it.quality : t('feed_series') + ' ' + it.quality) + ': ' + name;
            }
            else text = t('feed_many') + ': ' + count;

            Toast.show(text, 'bell', function () { Notify.open(); }, 6000);
        }
    };

    /* ------------------------------------------------------------------ */
    /* Уведомления                                                         */
    /* ------------------------------------------------------------------ */

    var Notify = {
        el: null,
        opened: false,

        init: function () {
            var self = this;

            this.el = $(
                '<div class="mobui-sheet">' +
                    '<div class="mobui-sheet__scrim"></div>' +
                    '<div class="mobui-sheet__surface">' +
                        '<div class="mobui-sheet__head">' +
                            '<div class="mobui-sheet__title">' + esc(t('notifications')) + '</div>' +
                            '<div class="mobui-sheet__close">' + icon('close') + '</div>' +
                        '</div>' +
                        '<div class="mobui-sheet__list"></div>' +
                    '</div>' +
                '</div>'
            );

            $('body').append(this.el);

            onTap(this.el.find('.mobui-sheet__scrim'), function () { self.close(); });
            onTap(this.el.find('.mobui-sheet__close'), function () { self.close(); });

            Lampa.Controller.add('mobui_sheet', {
                toggle: function () {
                    Lampa.Controller.collectionSet(self.el.find('.mobui-sheet__surface'));
                    Lampa.Controller.collectionFocus(false, self.el.find('.mobui-sheet__surface'));
                },
                up: function () { if (Navigator.canmove('up')) Navigator.move('up'); },
                down: function () { if (Navigator.canmove('down')) Navigator.move('down'); },
                back: function () { self.close(); }
            });
        },

        items: function () {
            return Feed.elements();
        },

        formatDate: function (time) {
            if (!time) return '';
            var d = new Date(time);
            if (isNaN(d.getTime())) return '';
            try { return d.toLocaleDateString(Lampa.Storage.get('language', 'ru'), { day: 'numeric', month: 'long' }); }
            catch (e) { return d.toDateString(); }
        },

        render: function () {
            var self = this;
            var list = this.el.find('.mobui-sheet__list').empty();
            var items = this.items();

            if (!items.length) {
                list.append($('<div class="mobui-sheet__empty"></div>').text(t('feed_empty')));
                return;
            }

            items.forEach(function (element, i) {
                var card = element.card || null;
                var poster = element.poster || (card && card.poster_path) || element.icon || element.img || '';

                if (poster && typeof poster === 'object') poster = poster[Lampa.Storage.get('tmdb_lang')] || (card && card.poster_path) || '';
                if (poster && poster.indexOf('http') !== 0 && poster.indexOf('./') !== 0) poster = tmdbImg(poster, 'w300');

                var badges = '';
                if (card) {
                    badges += badge(isSeries(card) ? t('series') : t('movie'));
                    if (cardQuality(card)) badges += badge(cardQuality(card));
                }

                var labels = (element.labels || []).map(function (l) { return translateObj(l); });

                var item = $(
                    '<div class="mobui-notice selector">' +
                        '<div class="mobui-notice__poster">' + (poster ? '<img src="' + esc(poster) + '" />' : '') + (card ? rating(cardVote(card)) : '') + '</div>' +
                        '<div class="mobui-notice__info">' +
                            '<div class="mobui-notice__top"><div class="mobui-notice__badges">' + badges + '</div><div class="mobui-notice__date">' + esc(self.formatDate(element.time)) + '</div></div>' +
                            '<div class="mobui-notice__content">' +
                                '<div class="mobui-notice__title"></div>' +
                                (labels.length ? '<div class="mobui-notice__episode">' + metaLine(labels) + '</div>' : '') +
                                '<div class="mobui-notice__descr"></div>' +
                            '</div>' +
                        '</div>' +
                    '</div>'
                );

                // Качество, если его нет в записи (сериал в «Продолжить» и т. п.) — подтягиваем
                if (card && !cardQuality(card)) {
                    Quality.get(card, function (q) {
                        var box = item.find('.mobui-notice__badges');
                        if (q && !box.find('.mobui-badge--q').length) box.append(badge(q, 'mobui-badge--q'));
                    });
                }

                item.find('.mobui-notice__title').html(translateObj(element.title));
                item.find('.mobui-notice__descr').html(translateObj(element.text));

                var go = function () {
                    if (!card) return;
                    self.close(true);
                    Lampa.Activity.push({
                        url: '',
                        component: 'full',
                        id: card.id,
                        method: element.method || (card.number_of_seasons || card.seasons || isSeries(card) ? 'tv' : 'movie'),
                        card: card,
                        source: card.source || Lampa.Storage.field('source')
                    });
                };

                item.on('hover:enter', go);
                onTap(item, go);

                if (i > 0) list.append('<div class="mobui-divider"></div>');
                list.append(item);
            });
        },

        open: function () {
            if (this.opened) return;

            Drawer.close(true);

            this.render();
            this.opened = true;
            this.el.addClass('open');
            $('body').addClass('mobui-sheet-open');

            Feed.markSeen();

            Lampa.Controller.toggle('mobui_sheet');
        },

        close: function (silent) {
            if (!this.opened) return;

            this.opened = false;
            this.el.removeClass('open');
            $('body').removeClass('mobui-sheet-open');

            Header.updateBell();

            if (!silent) Lampa.Controller.toggle('content');
        }
    };

    /* ------------------------------------------------------------------ */
    /* Запуск                                                              */
    /* ------------------------------------------------------------------ */

    /* ------------------------------------------------------------------ */
    /* «Картинка в картинке» в плеере Lampa на iPhone                      */
    /* ------------------------------------------------------------------ */

    // Lampa прячет кнопку PiP, когда открыта с экрана «Домой» на iOS.
    // Показываем её и, если стандартного API нет, включаем PiP через WebKit
    var Pip = {
        bound: false,

        video: function () {
            return document.querySelector('.player video');
        },

        enable: function () {
            var btn = document.querySelector('.player-panel__pip');
            if (!btn) return;

            // В приложении с экрана «Домой» iOS не даёт видео уйти в «Картинку в картинке»
            // (ограничение WebKit для web-приложений) — кнопку не показываем, как и сама Lampa
            var pwa = false;
            try { pwa = StatusBar.standalone(); } catch (e) { }
            if (pwa) { btn.classList.add('hide'); return; }

            btn.classList.remove('hide');

            if (this.bound) return;
            this.bound = true;

            var self = this;
            var handler = function (e) {
                var v = self.video();
                if (!v) return;

                v.setAttribute('playsinline', '');
                v.setAttribute('webkit-playsinline', '');

                // Стандартный API есть — дальше справится сама Lampa
                if (document.pictureInPictureEnabled && v.requestPictureInPicture) return;

                if (v.webkitSupportsPresentationMode && v.webkitSupportsPresentationMode('picture-in-picture')) {
                    e.stopImmediatePropagation();
                    e.preventDefault();
                    v.webkitSetPresentationMode(v.webkitPresentationMode === 'picture-in-picture' ? 'inline' : 'picture-in-picture');
                }
            };

            btn.addEventListener('hover:enter', handler, true);
            btn.addEventListener('click', handler, true);
        }
    };

    /* ------------------------------------------------------------------ */
    /* Ручная отметка «просмотрено» в онлайне Lampac                       */
    /* ------------------------------------------------------------------ */

    // Lampac ставит один и тот же значок и при запуске серии, и по пункту меню «Отметить»,
    // поэтому значок мы не учитываем (epState). Чтобы ручная отметка всё же работала,
    // переносим её на шкалу Lampa: «Отметить» — 100%, «Снять отметку» — 0%
    var MarkSeen = {
        last: null,
        init: function () {
            var self = this;
            var remember = function (e) {
                var el = e.target && e.target.closest ? e.target.closest('.online-prestige') : null;
                if (el) self.last = el;
            };
            ['touchstart', 'mousedown', 'hover:long', 'hover:focus'].forEach(function (n) {
                document.addEventListener(n, remember, true);
            });

            var show = Lampa.Select.show;
            Lampa.Select.show = function (params) {
                try {
                    var items = (params && params.items) || [];
                    var lampac = items.some(function (a) { return a && a.mark; }) && items.some(function (a) { return a && a.unmark; });
                    if (lampac && typeof params.onSelect === 'function' && self.last) {
                        var target = self.last, orig = params.onSelect;
                        params.onSelect = function (a) {
                            var r = orig.apply(this, arguments);
                            try { if (a && (a.mark || a.unmark)) self.apply(target, !!a.mark); } catch (e) { }
                            return r;
                        };
                    }
                } catch (e) { }
                return show.apply(this, arguments);
            };
        },

        apply: function (el, on) {
            var hash = $(el).find('.time-line').first().attr('data-hash');
            if (!hash) return;
            var v = Lampa.Timeline.view(hash) || {};
            var dur = v.duration || 0;
            Lampa.Timeline.update({ hash: hash, percent: on ? 100 : 0, time: on ? dur : 0, duration: dur });
        }
    };

    /* ------------------------------------------------------------------ */
    /* Автопереход на следующую серию                                      */
    /* ------------------------------------------------------------------ */

    // Серия закончилась — Lampa сама запускает следующую в новом элементе video. iOS (и другие
    // браузеры) не дают новому видео стартовать со звуком без нажатия: play() отклоняется,
    // а Lampa этого не замечает — крутится загрузка, и нажатие по экрану тоже не помогает.
    // Ловим такой отказ и показываем кнопку «Смотреть»: нажатие запускает видео
    var Autoplay = {
        btn: null,
        init: function () {
            var self = this;
            var proto = window.HTMLMediaElement && HTMLMediaElement.prototype;
            if (!proto || !proto.play) return;
            var play = proto.play;
            proto.play = function () {
                var video = this;
                var p = play.apply(this, arguments);
                if (p && typeof p.then === 'function') {
                    p.then(function () { self.hide(); }, function (e) {
                        if (e && e.name === 'NotAllowedError' && video.closest && video.closest('.player')) self.show(video);
                    });
                }
                return p;
            };
            try { Lampa.Player.listener.follow('destroy', function () { self.hide(); }); } catch (e) { }
        },

        show: function (video) {
            this.hide();
            var self = this;
            var btn = $('<div class="mobui-autoplay"><div class="mobui-autoplay__btn">' + icon('play') + '<span>' + esc(t('next_ep')) + '</span></div></div>');
            var go = function (e) {
                e.preventDefault();
                e.stopPropagation();
                self.hide();
                try {
                    var p = video.play();
                    if (p && p.then) p.then(function () { $('.player-video').removeClass('video--load'); }, function () { });
                } catch (x) { }
            };
            btn[0].addEventListener('click', go, true);
            btn[0].addEventListener('touchend', go, true);
            $('body').append(btn).addClass('mobui-autoplay-wait');
            this.btn = btn;
            video.addEventListener('playing', function () { self.hide(); }, { once: true });
        },

        hide: function () {
            if (this.btn) { this.btn.remove(); this.btn = null; }
            document.body.classList.remove('mobui-autoplay-wait');
        }
    };

    /* Статус-бар iOS: страница уходит под него, без отдельной подложки */
    var StatusBar = {
        color: '#120705',
        done: false,

        // iOS, приложение с экрана «Домой» + black-translucent: страница уходит под статус-бар,
        // но высота окна (100%, innerHeight) остаётся «экран минус статус-бар». Снизу
        // остаётся пустая полоса. Меряем недостающую высоту и дотягиваем раскладку до низа
        gap: 0,

        // Высота видимой области для CSS: фиксированный блок top:0/bottom:0
        // (не зависит от того, насколько мы растянули html/body)
        viewportHeight: function () {
            var probe = document.createElement('div');
            probe.style.cssText = 'position:fixed;top:0;bottom:0;left:0;width:0;visibility:hidden;pointer-events:none';
            document.documentElement.appendChild(probe);
            var h = probe.getBoundingClientRect().height;
            probe.parentNode.removeChild(probe);
            return h;
        },

        // Стили отдельным тегом: Lampa перезаписывает классы у <html>
        applyGap: function (gap) {
            var el = document.getElementById('mobui-gap-style');
            if (!el) {
                el = document.createElement('style');
                el.id = 'mobui-gap-style';
                document.head.appendChild(el);
            }

            el.textContent = !gap ? '' :
                'html, body { height: calc(100% + ' + gap + 'px) !important; }' +
                '.mobui-bg { bottom: -' + gap + 'px !important; }' +
                '.mobui-tabbar { bottom: ' + (24 - gap) + 'px !important; }' +
                '.mobui-drawer, .mobui-sheet { bottom: -' + gap + 'px !important; }' +
                'body.mobui .settings__content { height: calc(100% + ' + gap + 'px) !important; bottom: auto !important; }';
        },

        ios: function () {
            var ua = navigator.userAgent || '';
            return /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
        },

        standalone: function () {
            if (window.navigator.standalone) return true;
            try {
                return ['standalone', 'fullscreen', 'minimal-ui'].some(function (m) { return window.matchMedia('(display-mode: ' + m + ')').matches; });
            } catch (e) { return false; }
        },

        fixGap: function () {
            // Отключено: при растяжке до низа iOS сама меняет высоту окна, растяжка
            // снимается и включается снова — интерфейс прыгает. Надёжно убрать полосу
            // снизу плагином нельзя
            return;
            if (!this.standalone()) return;

            var self = this;

            this.innerGap = 0;

            var measure = function () {
                var portrait = window.innerWidth <= (self.realHeight ? self.realHeight() : window.innerHeight);
                var full = portrait ? Math.max(screen.width, screen.height) : Math.min(screen.width, screen.height);
                var clamp = function (g) { g = Math.round(g); return g >= 20 && g <= 100 ? g : 0; };

                // Меряем по настоящей высоте окна (window.innerHeight): она не меняется от того,
                // что мы растянули html/body. Замер по фиксированному блоку после растяжки
                // давал 0 и сбрасывал исправление (на iPhone: экран 956, окно 894 → 62)
                var real = self.realHeight ? self.realHeight() : window.innerHeight;
                var gap = clamp(full - real);

                // Это именно ошибка iOS только когда страница реально под статус-баром
                // (safe-area сверху > 0) и не хватает ровно его высоты. Иначе (Android,
                // iOS без viewport-fit=cover, где окно честно начинается под статус-баром)
                // ничего не трогаем
                var top = Diag.env('top');
                if (!self.ios() || top <= 0 || Math.abs(gap - top) > 4) gap = 0;

                if (gap === self.gap) { pending = null; return; }

                // iOS на мгновение отдаёт другую высоту окна (во время перерисовки после
                // растяжки и т. п.). Если реагировать на каждый замер, растяжка включается
                // и выключается по кругу — всё прыгает. Поэтому меняем решение только
                // после нескольких одинаковых замеров подряд, а выключаем ещё осторожнее
                if (pending === gap) hits++;
                else { pending = gap; hits = 1; }

                var need = (self.gap && !gap) ? 4 : 2;
                if (hits < need) {
                    clearTimeout(recheck);
                    recheck = setTimeout(measure, 500);
                    return;
                }

                pending = null;
                self.gap = gap;
                self.innerGap = gap;
                self.applyGap(gap);
                try { window.dispatchEvent(new Event('resize')); } catch (e) { }
            };

            var pending = null, hits = 0, recheck;

            // Lampa считает высоты слоёв от window.innerHeight — отдаём ей полную высоту
            try {
                var desc = Object.getOwnPropertyDescriptor(window, 'innerHeight') || Object.getOwnPropertyDescriptor(Window.prototype, 'innerHeight');

                if (desc && desc.get) {
                    var getter = desc.get;
                    this.realHeight = function () { return getter.call(window); };

                    Object.defineProperty(window, 'innerHeight', {
                        configurable: true,
                        get: function () {
                            var real = self.realHeight();
                            // Не больше высоты экрана, даже если iOS сама отдала полное окно
                            return Math.min(real + self.innerGap, Math.max(screen.width, screen.height, real));
                        }
                    });
                }
            } catch (e) { }

            measure();
            [300, 1000, 2500].forEach(function (t) { setTimeout(measure, t); });
            window.addEventListener('orientationchange', function () { setTimeout(measure, 400); });
            // iOS может уменьшить окно уже после запуска (окно было во весь экран,
            // потом стало короче на статус-бар) — перемеряем при каждом изменении
            var again;
            window.addEventListener('resize', function () {
                clearTimeout(again);
                again = setTimeout(measure, 150);
            });
        },

        // Статус-бар без подложки в приложении с экрана «Домой»: страница уходит под него.
        // Делается как можно раньше, до отрисовки Lampa. После смены viewport iOS может
        // оставить страницу прокрученной — тогда фиксированные элементы видны на месте,
        // а нажатия уходят мимо и нижняя панель уезжает за край. Поэтому сбрасываем
        // прокрутку и даём Lampa пересчитать размеры
        translucent: function () {
            if (this.done) return;
            this.done = true;

            // Экспериментально и по умолчанию выключено: без тегов в исходном index.html
            // iOS применяет режим нестабильно (граница у статус-бара, обрезанное меню)
            var on = Lampa.Storage.get('mobui_translucent', 'false');
            if (!(on === true || on === 'true')) return;

            var head = document.head;

            var viewport = head.querySelector('meta[name="viewport"]');
            if (viewport && viewport.content.indexOf('viewport-fit') < 0) viewport.content += ', viewport-fit=cover';

            var style = head.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
            if (!style) {
                style = document.createElement('meta');
                style.name = 'apple-mobile-web-app-status-bar-style';
                head.appendChild(style);
            }
            style.content = 'black-translucent';

            var fix = function () {
                if (window.scrollX || window.scrollY) window.scrollTo(0, 0);
                if (document.documentElement.scrollTop) document.documentElement.scrollTop = 0;
                if (document.body && document.body.scrollTop) document.body.scrollTop = 0;
            };

            var relayout = function () {
                fix();
                try { window.dispatchEvent(new Event('resize')); } catch (e) { }
            };

            [0, 100, 400, 1000, 2500].forEach(function (t) { setTimeout(relayout, t); });

            window.addEventListener('scroll', fix, { passive: true });
            window.addEventListener('orientationchange', function () { setTimeout(relayout, 300); });
            if (window.visualViewport) window.visualViewport.addEventListener('resize', fix);
        },
        init: function () {
            var self = this;
            var head = document.head;

            this.translucent();

            var theme = head.querySelector('meta[name="theme-color"]');
            if (!theme) {
                theme = document.createElement('meta');
                theme.name = 'theme-color';
                head.appendChild(theme);
            }

            var lock = function () {
                // Во время проигрывания — чёрный; иначе цвет фона под шапкой, если его удалось подобрать, иначе базовый
                var c = document.documentElement.classList.contains('mobui-player-black') ? '#000000' : (Bg.color || self.color);
                if (theme.getAttribute('content') !== c) theme.setAttribute('content', c);
            };

            lock();

            // Фон Lampa перекрашивает theme-color под картинку — возвращаем свой
            if (window.MutationObserver) new MutationObserver(lock).observe(theme, { attributes: true, attributeFilter: ['content'] });

            this.lockTheme = lock;

            document.documentElement.style.backgroundColor = self.color;
        },

        // Плеер открыт: поля вокруг видео и статус-бар чёрные. Lampa после шторок оставляет
        // там цвет страницы/шторки — класс на <html> и !important в CSS это перекрывают
        player: function (open) {
            var root = document.documentElement;
            root.classList.toggle('mobui-player-black', !!open);
            // Фон страницы держит модуль фона (инлайн с !important) — перекрашиваем через него
            if (Bg.color) Bg.paint();
            else {
                root.style.setProperty('background-color', open ? '#000' : this.color, 'important');
                if (document.body) document.body.style.setProperty('background-color', open ? '#000' : this.color, 'important');
            }
            if (this.lockTheme) this.lockTheme();
        }
    };

    /* Диагностика экрана (настройки Fluidity): размеры окна и безопасных зон */
    var Diag = {
        el: null,

        env: function (side) {
            var p = document.createElement('div');
            p.style.cssText = 'position:fixed;visibility:hidden;padding-top:env(safe-area-inset-' + side + ')';
            (document.body || document.documentElement).appendChild(p);
            var v = parseFloat(getComputedStyle(p).paddingTop) || 0;
            p.parentNode.removeChild(p);
            return v;
        },

        text: function () {
            var tab = document.querySelector('.mobui-tabbar');
            var vv = window.visualViewport;
            var rows = [
                'v ' + VERSION,
                'standalone: nav=' + !!window.navigator.standalone + ' media=' + StatusBar.standalone(),
                'screen: ' + screen.width + '×' + screen.height,
                'inner: ' + window.innerWidth + '×' + window.innerHeight + (StatusBar.realHeight ? ' (real ' + StatusBar.realHeight() + ')' : ''),
                'client: ' + document.documentElement.clientHeight + ', fixed: ' + StatusBar.viewportHeight() + (vv ? ', visual: ' + Math.round(vv.height) : ''),
                'safe: top ' + this.env('top') + ', bottom ' + this.env('bottom'),
                'gap: css ' + StatusBar.gap + ', js ' + (StatusBar.innerGap || 0),
                'colors: page ' + getComputedStyle(document.documentElement).backgroundColor + ', theme ' + ((document.querySelector('meta[name="theme-color"]') || {}).content || '-') + ', tint ' + (Bg.color || '-'),
                'body: ' + Math.round(document.body.getBoundingClientRect().height) + ', tabbar bottom: ' + (tab ? Math.round(tab.getBoundingClientRect().bottom) : '-'),
                'viewport: ' + ((document.querySelector('meta[name="viewport"]') || {}).content || ''),
                'width: inner ' + window.innerWidth + ', client ' + document.documentElement.clientWidth + (vv ? ', visual ' + Math.round(vv.width) + ' @' + Math.round(vv.offsetLeft) : '') + ', safe L ' + this.env('left') + ' R ' + this.env('right'),
                'bg: html ' + getComputedStyle(document.documentElement).backgroundColor + ', body ' + getComputedStyle(document.body).backgroundColor + ', player ' + document.body.classList.contains('mobui-player-open'),
                'source: ' + this.source(),
                'right edge: ' + this.edge(window.innerWidth - 1),
                'left edge: ' + this.edge(0)
            ];
            return rows.join('\n');
        },

        // Источник на странице онлайна как его отдаёт плагин — чтобы видеть, откуда берётся название
        source: function () {
            try {
                var act = Lampa.Activity.active() || {};
                var f = act.mobuiFilter;
                if (!f) return '-';
                var sel = (f.get('sort') || []).filter(function (x) { return x.selected; })[0];
                if (!sel) return 'none selected';
                return act.component + ' ' + JSON.stringify({ title: sel.title, source: sel.source, name: srcParse(sel.title, sel.source).name });
            } catch (e) { return 'err ' + e.message; }
        },

        // Что лежит у края экрана (сверху вниз по слоям) и какого оно цвета — ищем, откуда полоса
        edge: function (x) {
            var out = [];
            try {
                (document.elementsFromPoint(x, Math.round(window.innerHeight / 2)) || []).slice(0, 6).forEach(function (n) {
                    var c = getComputedStyle(n).backgroundColor;
                    out.push((n.tagName || '').toLowerCase() + (n.className && typeof n.className === 'string' ? '.' + n.className.trim().split(/\s+/).slice(0, 2).join('.') : '') + (c && c !== 'rgba(0, 0, 0, 0)' ? ' ' + c : ''));
                });
            } catch (e) { }
            return out.join(' > ') || '-';
        },

        toggle: function (on) {
            if (!on) {
                if (this.el) { this.el.remove(); this.el = null; }
                clearInterval(this.timer);
                return;
            }
            // Обновляется сам: в плеере тапнуть по блоку не выйдет
            var me = this;
            clearInterval(this.timer);
            this.timer = setInterval(function () { if (me.el) me.el.text(me.text()); }, 1500);

            if (!this.el) {
                this.el = $('<pre class="mobui-diag"></pre>');
                $('body').append(this.el);

            }

            this.el.text(this.text());
        }
    };

    /* ------------------------------------------------------------------ */
    /* Профили других плагинов в боковом меню                              */
    /* ------------------------------------------------------------------ */

    // Fluidity не делает свои профили, а даёт место, куда их встраивают другие плагины:
    // контейнер #fluidity-profiles в шапке бокового меню и window.Fluidity.profiles.
    //
    //   Fluidity.profiles.register({
    //       id: 'my-profiles',                         // имя вашего плагина
    //       list: function () { return [               // профили, вызывается при каждом показе
    //           { id: 1, name: 'Мама', avatar: 'https://…/1.png', active: true },
    //           { id: 2, name: 'Діти' }
    //       ]; },
    //       select: function (profile) { … },          // человек выбрал профиль
    //       add: function () { … }                     // необязательно: кнопка «+»
    //   });
    //   Fluidity.profiles.update();                    // список или активный профиль изменились
    //
    // Плагин загрузился раньше Fluidity — кладите описание в очередь:
    //   (window.fluidity_profiles = window.fluidity_profiles || []).push({ … });
    // и/или ждите Lampa.Listener.follow('fluidity', e => e.type === 'ready').
    // Можно и просто вставить свою разметку в #fluidity-profiles — тогда строка с именем скрывается
    var Profiles = {
        SLOT: 'fluidity-profiles',
        providers: [],

        init: function () {
            var self = this;
            var api = {
                slot: this.SLOT,
                register: function (p) { return self.register(p); },
                unregister: function (id) { self.unregister(id); },
                update: function () { self.update(); },
                active: function () { return self.active(); }
            };
            window.Fluidity = window.Fluidity || {};
            window.Fluidity.version = VERSION;
            window.Fluidity.profiles = api;

            var queue = window.fluidity_profiles;
            window.fluidity_profiles = { push: function (p) { self.register(p); } };
            if (queue && queue.length) for (var i = 0; i < queue.length; i++) this.register(queue[i]);

            // Свою разметку вставили прямо в контейнер — прячем строку с именем
            var slot = document.getElementById(this.SLOT);
            if (slot && window.MutationObserver) new MutationObserver(function () { self.layout(); }).observe(slot, { childList: true });

            var demo = Lampa.Storage.get('mobui_demo_profiles', 'false');
            if (demo === true || demo === 'true') this.demo(true);

            this.render();
            try { Lampa.Listener.send('fluidity', { type: 'ready', api: window.Fluidity }); } catch (e) { }
        },

        // Тестовые профили из настроек («Для тестов»): посмотреть ряд без плагина профилей.
        // Ничего не сохраняют, кроме того, какой из них выбран
        demo: function (enable) {
            if (!enable) { this.unregister('fluidity-demo'); return; }
            var names = ['Анна', 'Богдан', 'Вікторія', 'Гліб', 'Дарина', 'Євген', 'Женя', 'Зоряна'];
            this.register({
                id: 'fluidity-demo',
                list: function () {
                    var cur = +Lampa.Storage.get('mobui_demo_profile', '1') || 1;
                    return names.map(function (n, i) { return { id: i + 1, name: n, active: cur === i + 1 }; });
                },
                select: function (prof) { Lampa.Storage.set('mobui_demo_profile', String(prof.id)); },
                add: function () { try { Toast.show(t('demo_prof_add'), 'plus'); } catch (e) { } }
            });
        },

        register: function (p) {
            if (!p || typeof p.list !== 'function') return false;
            this.unregister(p.id);
            this.providers.push(p);
            this.update();
            return true;
        },

        unregister: function (id) {
            if (id === undefined) return;
            this.providers = this.providers.filter(function (x) { return x.id !== id; });
            this.update();
        },

        update: function () {
            this.render();
            try { Header.updateProfile(); } catch (e) { }
        },

        // Последний подключённый плагин главный — профили двух плагинов сразу не смешиваем
        provider: function () { return this.providers[this.providers.length - 1] || null; },

        list: function () {
            var p = this.provider();
            if (!p) return [];
            var list = [];
            try { list = p.list() || []; } catch (e) { console.error('Fluidity', 'profiles list error', e); }
            return Array.isArray(list) ? list.filter(function (x) { return x && (x.name || x.id !== undefined); }) : [];
        },

        active: function () {
            var list = this.list();
            for (var i = 0; i < list.length; i++) if (list[i].active) return list[i];
            return null;
        },

        // Аватар: картинка, если есть, иначе первая буква имени
        paint: function (el, avatar, name) {
            el.empty().removeClass('mobui-avatar--img');
            if (avatar) {
                var img = $('<img alt="" />');
                img.on('error', function () { el.removeClass('mobui-avatar--img').text(String(name || '?').charAt(0).toUpperCase()); $(this).remove(); });
                img.attr('src', avatar);
                el.addClass('mobui-avatar--img').append(img);
            }
            else el.text(String(name || '?').charAt(0).toUpperCase());
        },

        render: function () {
            var slot = $('#' + this.SLOT);
            if (!slot.length) return;
            var self = this;
            var p = this.provider();
            var list = this.list();

            slot.children('.mobui-profiles__box').remove();

            if (p && list.length) {
                var box = $('<div class="mobui-profiles__box"><div class="mobui-profiles__title"></div></div>');
                box.find('.mobui-profiles__title').text(t('profiles'));
                var row = $('<div class="mobui-profiles__row"></div>');
                list.forEach(function (prof) {
                    var item = $('<div class="mobui-profiles__item"><div class="mobui-profiles__pic"><div class="mobui-avatar mobui-profiles__avatar"></div></div><div class="mobui-profiles__name"></div></div>');
                    self.paint(item.find('.mobui-profiles__avatar'), prof.avatar, prof.name);
                    // Активный — зелёная галочка в вырезе аватарки, как в макете
                    if (prof.active) item.find('.mobui-profiles__pic').append('<div class="mobui-profiles__check">' + icon('profile-check') + '</div>');
                    item.find('.mobui-profiles__name').text(prof.name || '');
                    item.toggleClass('active', !!prof.active);
                    onTap(item, function () {
                        try { Drawer.close(); } catch (e) { }
                        setTimeout(function () {
                            try { if (typeof p.select === 'function') p.select(prof); } catch (e) { console.error('Fluidity', 'profile select error', e); }
                            self.update();
                        }, 50);
                    });
                    row.append(item);
                });
                if (typeof p.add === 'function') {
                    var add = $('<div class="mobui-profiles__item mobui-profiles__item--add"><div class="mobui-profiles__pic"><div class="mobui-profiles__add">' + icon('profile-add') + '</div></div><div class="mobui-profiles__name"></div></div>');
                    add.find('.mobui-profiles__name').text(t('profile_add'));
                    onTap(add, function () {
                        try { Drawer.close(); } catch (e) { }
                        setTimeout(function () { try { p.add(); } catch (e) { } }, 50);
                    });
                    row.append(add);
                }
                slot.append(box.append(row));
            }

            this.layout();
        },

        // Есть что-то в контейнере — он вместо строки с именем
        layout: function () {
            var slot = $('#' + this.SLOT);
            var busy = slot.children().length > 0;
            slot.toggleClass('mobui-profiles--on', busy);
            slot.siblings('.mobui-profile').toggle(!busy);
        }
    };

    // Вид верха страницы онлайна: cover — кадр с логотипом, full — постер на всю ширину,
    // trailer — трейлер YouTube. Раньше был переключатель «Трейлер в онлайне» — учитываем его
    // Стеклянная шапка — пока на экране страница онлайна с постером на всю ширину. Решаем по
    // активной странице, а не по каждой открытой: раньше прежняя страница онлайна в истории
    // выключала стекло, а текущая включала — шапка мигала
    function syncHead() {
        var on = !!document.querySelector('.activity--active .mobui-online--full') && !document.body.classList.contains('mobui-player-open');
        document.body.classList.toggle('mobui-full-head', on);
    }

    function coverMode() {
        var v = Lampa.Storage.get('mobui_online_cover', '');
        if (v === 'cover' || v === 'full' || v === 'trailer') return v;
        var old = Lampa.Storage.get('mobui_online_trailer', false);
        return old === true || old === 'true' ? 'trailer' : 'cover';
    }

    // Главная на телефоне: прокручивает её только палец. Lampa сама двигает страницу к «активному»
    // ряду (фокус пульта): при касании ряда, возврате на главную, событии resize — ряды дёргались
    // и страница уезжала. Запрещаем ей менять прокрутку главной; наш код делает это через setTop
    var MainScroll = {
        native: null,
        ok: false,

        init: function () {
            var self = this;
            this.native = Object.getOwnPropertyDescriptor(Element.prototype, 'scrollTop');
            if (!this.native || !this.native.set) return;
            Lampa.Listener.follow('activity', function (e) {
                if (e.component !== 'main' || (e.type !== 'start' && e.type !== 'create')) return;
                var lock = function () { try { self.lock(scrollerOf($(e.object.activity.render()).find('.scroll__body')[0])); } catch (err) { } };
                lock();
                setTimeout(lock, 0);
                setTimeout(lock, 500);
            });
        },

        lock: function (sc) {
            if (!sc || sc.mobuiLocked) return;
            sc.mobuiLocked = true;
            var nat = this.native, self = this;
            Object.defineProperty(sc, 'scrollTop', {
                configurable: true,
                get: function () { return nat.get.call(this); },
                set: function (v) { if (self.ok) nat.set.call(this, v); }
            });
        },

        set: function (sc, v) {
            this.ok = true;
            try { sc.scrollTop = v; } finally { this.ok = false; }
        }
    };

    function isMobile() {
        try { if (Lampa.Platform.screen('mobile')) return true; } catch (e) { }
        return window.innerWidth <= 600 && ('ontouchstart' in window);
    }

    function start() {
        if (window.mobui_started) return;
        window.mobui_started = true;

        Lampa.Manifest && Lampa.Manifest.plugins && Lampa.Manifest.plugins.push && Lampa.Manifest.plugins.push({ type: 'other', name: 'Fluidity', version: VERSION });

        if (!isMobile()) {
            console.log('Fluidity', 'not a mobile screen, skip');
            return;
        }

        $('head').append('<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Roboto+Mono:wght@400;500;700&display=swap">');
        $('head').append('<style id="mobui-style">' + CSS + '</style>');

        document.body.classList.add('mobui');

        // Z01 в «новом» виде рисует серии своей разметкой (mo-tile), которую наша страница онлайна
        // не понимает. Пока работает Fluidity, Z01 читает «классический» вид — сохранённую
        // настройку не трогаем: без Fluidity у него снова будет свой новый вид
        try {
            var sget = Lampa.Storage.get;
            Lampa.Storage.get = function (name) {
                if (name === 'z01_ui_mode') return 'classic';
                return sget.apply(this, arguments);
            };
        } catch (e) { }

        Continue.register();

        StatusBar.init();

        // Встроенный плеер Lampa: наши шапка и табы над ним не нужны
        try {
            var setOpen = function (open) {
                var was = document.body.classList.contains('mobui-player-open');
                document.body.classList.toggle('mobui-player-open', !!open);
                try { StatusBar.player(open); } catch (e) { }
                // Вышли из плеера (часто уже в другой ориентации) — пересчитать раскладку страницы,
                // иначе трейлер остаётся с отступом, посчитанным для повёрнутого экрана
                if (was && !open) [0, 300, 800].forEach(function (ms) {
                    setTimeout(function () { try { window.dispatchEvent(new Event('resize')); } catch (e) { } }, ms);
                });
            };
            var syncPlayer = function () {
                var open = false;
                try { open = Lampa.Player.opened(); } catch (e) { }
                setOpen(open);
            };
            Lampa.Player.listener.follow('start', function () { setOpen(true); Pip.enable(); });
            Lampa.Player.listener.follow('ready', function () { setOpen(true); Pip.enable(); });
            Lampa.Player.listener.follow('destroy', function () { setTimeout(syncPlayer, 0); });
        } catch (e) { }

        var parts = [TapGuard, MainScroll, CardPress, MarkSeen, Autoplay, Favorites, SelectBox, PersonRow, Bg, Header, Notify, TabBar, Drawer, Profiles, Quality, Feed, Cards, Hero, Settings, Search, RelSource, CardActions, TapWatch, Online];

        parts.forEach(function (part) {
            try { part.init(); }
            catch (e) { console.error('Fluidity', 'init error', e); }
        });

        var fill = Lampa.Storage.get('mobui_testfill', 'false');
        if (fill === true || fill === 'true') TestFill.toggle(true);

        var clear = Lampa.Storage.get('mobui_testclear', 'false');
        if (clear === true || clear === 'true') TestFill.clear(true);

        var diag = Lampa.Storage.get('mobui_diag', 'false');
        if (diag === true || diag === 'true') setTimeout(function () { Diag.toggle(true); }, 1500);

        console.log('Fluidity', 'started', VERSION);
    }

    // Тест: сплошной яркий фон без картинки и затемнения. Нужен, чтобы понять,
    // чьё затемнение под статус-баром — наше или системное (iOS)
    var TestFill = {
        toggle: function (on) {
            var el = document.getElementById('mobui-testfill-style');
            if (!on) { if (el) el.remove(); return; }
            if (!el) {
                el = document.createElement('style');
                el.id = 'mobui-testfill-style';
                document.head.appendChild(el);
            }
            el.textContent =
                'html, body, body.mobui, .mobui-bg { background: #ff00ff !important; }' +
                '.mobui-bg__img, .mobui-bg__overlay { display: none !important; }';
        },

        // iOS рисует под статус-баром полосу-градиент цветом фона страницы (html/body).
        // Проверка: убираем этот цвет совсем
        clear: function (on) {
            var el = document.getElementById('mobui-testclear-style');
            if (!on) { if (el) el.remove(); return; }
            if (!el) {
                el = document.createElement('style');
                el.id = 'mobui-testclear-style';
                document.head.appendChild(el);
            }
            el.textContent = 'html, body, body.mobui { background: transparent !important; background-color: transparent !important; }';
        }
    };

    function boot() {
        if (!window.Lampa || !Lampa.Listener) return setTimeout(boot, 200);

        try {
            if (isMobile()) {
                // Тёмный цвет фона сразу при загрузке: iOS красит им область статус-бара
                document.documentElement.style.backgroundColor = StatusBar.color;
                if (document.body) document.body.style.backgroundColor = StatusBar.color;
                StatusBar.fixGap();
                StatusBar.translucent();
                Continue.register();
            }
        } catch (e) { }

        if (window.appready) start();
        else {
            Lampa.Listener.follow('app', function (e) {
                if (e.type === 'ready') start();
            });
        }
    }

    boot();
})();
