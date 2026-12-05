    /* ------------------------------------------------------------------ */
    /* Трейлер в плеере Lampa: старт без звука («Смотреть трейлер»)        */
    /* ------------------------------------------------------------------ */

    // Плеер Lampa запускает YouTube со звуком — iPhone такое без нажатия на само видео не пускает,
    // и Lampa просит нажать Play. Без звука iOS запускает ролик сам. Поэтому для нашей кнопки
    // «Смотреть трейлер» просим у моста YouTube в Lampa (youtube.html) старт без звука,
    // а поверх плеера — кнопка «Включить звук». Мост лежит на том же сервере, что и Lampa,
    // поэтому до его плеера можно дотянуться напрямую
    var TrailerMute = {
        armed: 0,
        frame: null,
        btn: null,

        play: function (key, title) {
            if (!key) return;
            this.armed = Date.now();
            Lampa.Player.play({ title: title || '', url: 'https://www.youtube.com/watch?v=' + key, youtube: true, id: key });
        },

        sameOrigin: function (url) {
            try { return new URL(url, location.href).origin === location.origin; } catch (e) { return false; }
        },

        // Lampa задаёт адрес моста одной строкой с mute=0 — подменяем на mute=1 только для
        // трейлера, запущенного нашей кнопкой (и только если мост на нашем сервере)
        hook: function (el, url) {
            if (!this.armed || Date.now() - this.armed > 10000) return url;
            if (typeof url !== 'string' || url.indexOf('youtube.html') < 0 || url.indexOf('bridgeId=') < 0) return url;
            if (!this.sameOrigin(url)) { this.armed = 0; return url; }
            this.armed = 0;
            this.frame = el;
            var self = this;
            setTimeout(function () { self.button(); }, 0);
            return url.replace(/([?&])mute=0/, '$1mute=1');
        },

        bridge: function () {
            try { return this.frame && this.frame.contentWindow && this.frame.contentWindow.player; } catch (e) { return null; }
        },

        button: function () {
            var self = this;
            this.drop();
            var btn = $('<div class="mobui-yt-sound">' + icon('volume-x') + '<span></span></div>');
            btn.find('span').text(t('tr_sound'));
            onTap(btn, function () {
                var p = self.bridge();
                try { if (p) { p.unMute(); p.setVolume(100); p.playVideo(); } } catch (e) { }
                self.drop();
            });
            $('body').append(btn);
            this.btn = btn;
        },

        drop: function () {
            if (this.btn) { this.btn.remove(); this.btn = null; }
        },

        init: function () {
            var self = this;
            try {
                var d = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'src');
                if (d && d.set && !HTMLIFrameElement.prototype.mobuiTr) {
                    Object.defineProperty(HTMLIFrameElement.prototype, 'src', {
                        configurable: true,
                        enumerable: d.enumerable,
                        get: d.get,
                        set: function (v) { d.set.call(this, self.armed ? self.hook(this, v) : v); }
                    });
                    HTMLIFrameElement.prototype.mobuiTr = true;
                }
            } catch (e) { }
            try {
                Lampa.Player.listener.follow('destroy', function () { self.drop(); self.frame = null; self.armed = 0; });
            } catch (e) { }
        }
    };

