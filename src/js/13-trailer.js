    /* ------------------------------------------------------------------ */
    /* Экран трейлера (кнопка «Смотреть трейлер» у ещё не вышедших)        */
    /* ------------------------------------------------------------------ */

    // Плеер Lampa запускает YouTube со звуком — iPhone такое без нажатия на само видео не пускает
    // и Lampa просит нажать Play. Здесь ролик стартует сразу без звука (это iOS разрешает),
    // звук — одной кнопкой. youtube-nocookie: без рекламы перед роликом
    var TrailerScreen = {
        el: null,
        onMsg: null,

        open: function (key, title) {
            var self = this;
            if (!key) return;
            this.close(true);

            var origin = encodeURIComponent(location.origin);
            var el = $('<div class="mobui-trailer">' +
                '<div class="mobui-trailer__top">' +
                    '<div class="mobui-trailer__back">' + icon('chevron-left') + '</div>' +
                    '<div class="mobui-trailer__title"></div>' +
                '</div>' +
                '<div class="mobui-trailer__video"><iframe referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen frameborder="0"></iframe></div>' +
                '<div class="mobui-trailer__sound">' + icon('volume-x') + '<span></span></div>' +
            '</div>');
            el.find('.mobui-trailer__title').text(title || '');
            el.find('.mobui-trailer__sound span').text(t('tr_sound'));
            var frame = el.find('iframe');
            // свои кнопки YouTube (пауза, перемотка, звук) остаются — они работают и на iPhone
            frame.attr('src', 'https://www.youtube-nocookie.com/embed/' + key + '?autoplay=1&mute=1&playsinline=1&controls=1&rel=0&iv_load_policy=3&modestbranding=1&enablejsapi=1&origin=' + origin + '&widget_referrer=' + origin);
            $('body').append(el).addClass('mobui-trailer-open');
            this.el = el;

            var send = function (func) {
                try { frame[0].contentWindow.postMessage(JSON.stringify({ event: 'command', func: func, args: [] }), '*'); } catch (e) { }
            };
            var sound = el.find('.mobui-trailer__sound');
            frame.on('load', function () {
                var ping = function () { try { frame[0].contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'mobui-tr' }), '*'); } catch (e) { } };
                ping(); setTimeout(ping, 600); setTimeout(ping, 1800);
            });
            // звук включили кнопкой YouTube — наша кнопка больше не нужна
            this.onMsg = function (e) {
                if (!frame[0] || e.source !== frame[0].contentWindow) return;
                var d;
                try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (er) { return; }
                var info = d && d.info;
                if (info && info.muted === false) sound.addClass('hide');
            };
            window.addEventListener('message', this.onMsg);

            onTap(sound, function () {
                send('unMute');
                send('playVideo');
                sound.addClass('hide');
            });
            onTap(el.find('.mobui-trailer__back'), function () { self.close(); });

            Lampa.Controller.add('mobui_trailer', {
                toggle: function () { },
                back: function () { self.close(); }
            });
            Lampa.Controller.toggle('mobui_trailer');
        },

        close: function (silent) {
            if (!this.el) return;
            if (this.onMsg) window.removeEventListener('message', this.onMsg);
            this.onMsg = null;
            this.el.remove();
            this.el = null;
            $('body').removeClass('mobui-trailer-open');
            if (!silent) Lampa.Controller.toggle('content');
        }
    };

