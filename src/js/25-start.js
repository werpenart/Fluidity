    /* ------------------------------------------------------------------ */
    /* Запуск                                                              */
    /* ------------------------------------------------------------------ */

    function isMobile() {
        if (window.mobui_desk) return false;
        try { if (Lampa.Platform.screen('mobile')) return true; } catch (e) { }
        return window.innerWidth <= 600 && ('ontouchstart' in window);
    }

    // Вид для компьютера — пока тестовый, включается в настройках Fluidity
    function deskOn() {
        try { var v = Lampa.Storage.get('mobui_desktop', false); return v === true || v === 'true'; } catch (e) { return false; }
    }
    function isDesk() { return !isMobile() && deskOn(); }

    function start() {
        if (window.mobui_started) return;
        window.mobui_started = true;

        Lampa.Manifest && Lampa.Manifest.plugins && Lampa.Manifest.plugins.push && Lampa.Manifest.plugins.push({ type: 'other', name: 'Fluidity', version: VERSION });

        if (!isMobile() && !deskOn()) {
            // На компьютере без включённого вида — только переключатель в настройках
            try { Settings.deskOnly(); } catch (e) { }
            console.log('Fluidity', 'not a mobile screen, skip');
            return;
        }

        $('head').append('<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Roboto+Mono:wght@400;500;700&display=swap">');
        $('head').append('<style id="mobui-style">' + CSS + '</style>');

        document.body.classList.add('mobui');
        if (isDesk()) { document.body.classList.add('mobui-desk'); Desk.scale(); }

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

        var parts = [TapGuard, MainScroll, CardPress, MarkSeen, Autoplay, Favorites, SelectBox, PersonRow, Bg, Header, Notify, TabBar, Drawer, Profiles, Quality, Feed, Cards, Hero, Settings, Search, RelSource, CardActions, TapWatch, Online, Kino, TrailerMute, Desk];

        parts.forEach(function (part) {
            try { part.init(); }
            catch (e) { console.error('Fluidity', 'init error', e); }
        });

        console.log('Fluidity', 'started', VERSION);
    }


    function boot() {
        if (!window.Lampa || !Lampa.Listener) return setTimeout(boot, 200);

        // Вид для компьютера: Lampa должна вести себя как на телефоне (обычная прокрутка колесом/
        // полосой вместо «телевизионной», те же шторки) — на этом построены все модули Fluidity.
        // Подменяем её проверку «экран телефона / телевизора», пока вид включён
        try {
            if (!window.mobui_desk_patched && deskOn() && Lampa.Platform && !Lampa.Platform.screen('mobile')) {
                window.mobui_desk_patched = true;
                var scr = Lampa.Platform.screen;
                Lampa.Platform.screen = function (need) {
                    if (need === 'tv') return false;
                    if (need === 'mobile') return true;
                    return scr.apply(this, arguments);
                };
                window.mobui_desk = true;
                // touch-device — у Lampa это обычная прокрутка (колесо, полоса) вместо «телевизионной»
                $('body').addClass('true--mobile touch-device');
            }
        } catch (e) { }

        try {
            if (isMobile()) {
                // Тёмный цвет фона сразу при загрузке: iOS красит им область статус-бара
                document.documentElement.style.backgroundColor = StatusBar.color;
                if (document.body) document.body.style.backgroundColor = StatusBar.color;
                StatusBar.fixGap();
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
