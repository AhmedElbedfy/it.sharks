/* IT Sharks Community: language switch, team cards and small hover touches.
   No libraries. Text for both languages lives in data-en / data-ar attributes. */
(function () {
    "use strict";

    var root = document.documentElement;
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var META = {
        en: {
            title: "IT Sharks Community | IT professionals and students in Egypt",
            description: "IT Sharks is a community for IT professionals and students in Egypt. Ask questions, share knowledge and grow your skills together on Discord and Facebook.",
            toggleLabel: "التبديل إلى العربية"
        },
        ar: {
            title: "مجتمع IT Sharks | محترفو وطلاب تكنولوجيا المعلومات في مصر",
            description: "IT Sharks مجتمع لمحترفي وطلاب تكنولوجيا المعلومات في مصر. اسأل وشارك المعرفة وطوّر مهاراتك معنا على ديسكورد وفيسبوك.",
            toggleLabel: "Switch to English"
        }
    };

    /* ---------- Team ---------- */
    var ICONS = { linkedin: "i-linkedin", github: "i-github", facebook: "i-facebook", website: "i-link" };
    var LINK_NAMES = { linkedin: "LinkedIn", github: "GitHub", facebook: "Facebook", website: "Website" };

    function initials(name) {
        return name.split(/\s+/).filter(function (w) { return /^[A-Za-z\u0600-\u06FF]/.test(w); })
            .map(function (w) { return w.charAt(0); }).slice(0, 2).join("").toUpperCase();
    }

    function el(tag, cls, text) {
        var node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text) node.textContent = text;
        return node;
    }

    function renderTeam() {
        var grid = document.getElementById("teamGrid");
        var team = window.IT_SHARKS_TEAM || [];
        if (!grid) return;
        grid.textContent = "";

        team.forEach(function (m, i) {
            var card = el("article", "member tilt accent-" + (m.accent || "blue"));
            card.style.setProperty("--i", i);

            var avatar = el("div", "member__avatar");
            if (m.photo) {
                var img = el("img");
                img.src = m.photo;
                img.alt = m.name;
                img.width = 96; img.height = 96;
                img.loading = "lazy";
                avatar.appendChild(img);
            } else {
                avatar.appendChild(el("span", "", initials(m.name)));
            }
            card.appendChild(avatar);

            card.appendChild(el("h3", "member__name", m.name));

            var role = el("p", "member__role", m.role.en);
            role.setAttribute("data-en", m.role.en);
            role.setAttribute("data-ar", m.role.ar || m.role.en);
            card.appendChild(role);

            if (m.tags && m.tags.length) {
                var tags = el("ul", "member__tags");
                m.tags.forEach(function (t) { tags.appendChild(el("li", "", t)); });
                card.appendChild(tags);
            }

            if (m.links) {
                var links = el("div", "member__links");
                Object.keys(m.links).forEach(function (k) {
                    if (!m.links[k] || !ICONS[k]) return;
                    var a = el("a");
                    a.href = m.links[k];
                    a.target = "_blank";
                    a.rel = "noopener";
                    a.setAttribute("aria-label", m.name + " on " + LINK_NAMES[k]);
                    a.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#' + ICONS[k] + '"></use></svg>';
                    links.appendChild(a);
                });
                card.appendChild(links);
            }

            grid.appendChild(card);
        });
    }

    /* ---------- Language ---------- */
    function setLang(lang, save) {
        if (lang !== "ar") lang = "en";
        root.lang = lang;
        root.dir = lang === "ar" ? "rtl" : "ltr";

        document.querySelectorAll("[data-en]").forEach(function (node) {
            var text = node.getAttribute("data-" + lang);
            if (text) node.textContent = text;
        });

        document.title = META[lang].title;
        var desc = document.getElementById("meta-description");
        if (desc) desc.setAttribute("content", META[lang].description);
        var toggle = document.getElementById("langToggle");
        if (toggle) toggle.setAttribute("aria-label", META[lang].toggleLabel);

        if (save) {
            try { localStorage.setItem("itsharks-lang", lang); } catch (e) { /* private mode */ }
            history.replaceState(null, "", lang === "ar" ? "#ar" : location.pathname + location.search);
        }
    }

    function startLang() {
        var lang = "en";
        if (location.hash === "#ar") lang = "ar";
        else {
            try { lang = localStorage.getItem("itsharks-lang") || "en"; } catch (e) { /* ignore */ }
        }
        setLang(lang, false);

        var toggle = document.getElementById("langToggle");
        if (toggle) toggle.addEventListener("click", function () {
            document.body.classList.add("is-switching");
            setTimeout(function () {
                setLang(root.lang === "ar" ? "en" : "ar", true);
                document.body.classList.remove("is-switching");
            }, reduceMotion ? 0 : 160);
        });
    }

    /* ---------- Reveal on scroll ---------- */
    function startReveal() {
        var items = document.querySelectorAll(".section__head, .card, .member, .platform, .note");
        if (reduceMotion || !("IntersectionObserver" in window)) {
            items.forEach(function (n) { n.classList.add("in"); });
            return;
        }
        items.forEach(function (n) { n.classList.add("reveal"); });
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
        items.forEach(function (n) { io.observe(n); });
    }

    /* ---------- Hover tilt + glow (fine pointers only) ---------- */
    function startTilt() {
        if (reduceMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        document.addEventListener("pointermove", function (e) {
            var card = e.target.closest && e.target.closest(".tilt");
            if (!card) return;
            var r = card.getBoundingClientRect();
            var x = (e.clientX - r.left) / r.width;
            var y = (e.clientY - r.top) / r.height;
            card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
            card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
            card.style.setProperty("--rx", ((0.5 - y) * 6).toFixed(2) + "deg");
            card.style.setProperty("--ry", ((x - 0.5) * 6).toFixed(2) + "deg");
        });
        document.addEventListener("pointerout", function (e) {
            var card = e.target.closest && e.target.closest(".tilt");
            if (card && !card.contains(e.relatedTarget)) {
                card.style.removeProperty("--rx");
                card.style.removeProperty("--ry");
            }
        });
    }

    /* ---------- Header shadow on scroll ---------- */
    function startHeader() {
        var header = document.querySelector(".header");
        if (!header) return;
        var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
    }

    renderTeam();
    startLang();
    startReveal();
    startTilt();
    startHeader();
})();
