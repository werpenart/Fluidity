    /* ------------------------------------------------------------------ */
    /* Вид для компьютера (тест): те же модули, что на телефоне, поверх —  */
    /* свои размеры (body.mobui-desk, стили в desk.css) и поведение мыши   */
    /* ------------------------------------------------------------------ */

    // Все размеры десктопного вида — из макета для экрана шириной 2560 и умножаются на --dk
    // (ширина окна / 2560): интерфейс резиновый, на любой ширине пропорции макета
    var Desk = {
        on: function () { return document.body.classList.contains('mobui-desk'); },

        scale: function () {
            var k = Math.max(0.4, Math.min(1.6, window.innerWidth / 2560));
            document.documentElement.style.setProperty('--dk', k.toFixed(4));
        },

        init: function () {
            if (!this.on()) return;
            var self = this;
            $(window).on('resize', function () { self.scale(); self.rowsUpdate(); });
            setInterval(function () { self.rows(); }, 700);
            // Lampa сама крутит страницу колесом шагами по 150px поверх обычной прокрутки —
            // прокрутка дёргалась. Отключаем её шаги у прокрутки под мышью; само событие колеса
            // идёт дальше как обычно (по нему наш код узнаёт, что человек сам крутит страницу)
            var quiet = function (e) {
                var sc = e.target && e.target.closest && e.target.closest('.scroll');
                for (; sc; sc = sc.parentElement && sc.parentElement.closest('.scroll')) {
                    var inst = sc.Scroll;
                    if (!inst || inst.mobuiQuiet) continue;
                    inst.mobuiQuiet = true;
                    inst.wheel = function () { };
                    try { Object.defineProperty(inst, 'onWheel', { configurable: true, get: function () { return null; }, set: function () { } }); } catch (x) { }
                }
            };
            document.addEventListener('wheel', quiet, { capture: true, passive: true });
            document.addEventListener('mousewheel', quiet, { capture: true, passive: true });
            Lampa.Listener.follow('activity', function (e) {
                if (e.type === 'start') setTimeout(function () { self.rows(); self.title(); }, 100);
            });
            // Шапка видна и над поиском — заголовок «Поиск», пока он открыт
            if (Lampa.Controller.listener) Lampa.Controller.listener.follow('toggle', function () { setTimeout(function () { self.title(); }, 60); });
        },

        // Ряды карточек прокручиваются вбок стрелками (мышью не свайпнешь)
        rows: function () {
            var self = this;
            $('.items-line').each(function () {
                var line = $(this);
                var sc = line.find('.scroll--horizontal')[0];
                if (!sc) return;
                if (line.data('mobuiArr')) { if (line.data('mobuiArrUpd')) line.data('mobuiArrUpd')(); return; }
                line.data('mobuiArr', 1);
                var box = $(sc).parent();
                box.css('position', 'relative');
                var prev = $('<div class="mobui-rarr mobui-rarr--prev">' + icon('chevron-left') + '</div>');
                var next = $('<div class="mobui-rarr mobui-rarr--next">' + icon('chevron-right') + '</div>');
                box.append(prev).append(next);
                var upd = function () {
                    var max = sc.scrollWidth - sc.clientWidth;
                    prev.toggleClass('on', sc.scrollLeft > 4);
                    next.toggleClass('on', sc.scrollLeft < max - 4);
                    // По центру кадра карточки (ряд увеличен zoom — считаем в его единицах)
                    var v = line.find('.card__view')[0];
                    if (v && v.offsetHeight) {
                        var top = v.getBoundingClientRect().top - box[0].getBoundingClientRect().top + v.offsetHeight / 2 - (next[0].offsetHeight || 0) / 2;
                        prev.css('top', top + 'px');
                        next.css('top', top + 'px');
                    }
                };
                line.data('mobuiArrUpd', upd);
                sc.addEventListener('scroll', upd, { passive: true });
                var step = function (dir) {
                    try { sc.scrollBy({ left: dir * sc.clientWidth * 0.8, behavior: 'smooth' }); }
                    catch (e) { sc.scrollLeft += dir * sc.clientWidth * 0.8; }
                };
                onTap(prev, function () { step(-1); });
                onTap(next, function () { step(1); });
                upd();
            });
        },

        title: function () {
            try {
                if (document.body.classList.contains('search--open')) Header.el.find('.mobui-head__title').text(Lampa.Lang.translate('search'));
                else Header.setTitle($('.head .head__title').text());
            } catch (e) { }
        },

        rowsUpdate: function () {
            $('.items-line').each(function () { var f = $(this).data('mobuiArrUpd'); if (f) f(); });
        }
    };

