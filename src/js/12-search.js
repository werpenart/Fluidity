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

