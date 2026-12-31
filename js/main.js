document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const I18N = {
    de: {
      'meta.home.title': 'Denja Amstutz – Multimediaproducer | Film & Fotografie',
      'meta.home.desc': 'Denja Amstutz ist Multimediaproducer. Portfolio mit Film, Fotografie und visuellem Erzählen.',
      'meta.works.title': 'Arbeiten - Denja Amstutz',
      'meta.works.desc': 'Ausgewählte Arbeiten aus den Bereichen Dokumentarfilm, Events, Drohne, Reels und Produktfotografie.',
      'meta.about.title': 'Über mich - Denja Amstutz',
      'meta.about.desc': 'Über Denja Amstutz: Fotografie, Social-Media-Content und filmisches Storytelling.',
      'meta.contact.title': 'Kontakt - Denja Amstutz',
      'meta.contact.desc': 'Kontakt zu Denja Amstutz für Multimedia Production, Film und Fotografie.',
      'meta.privacy.title': 'Datenschutzerklärung - Denja Amstutz',
      'meta.privacy.desc': 'Datenschutzerklärung der Website von Denja Amstutz.',
      'meta.imprint.title': 'Impressum – Denja Amstutz',
      'meta.imprint.desc': 'Impressum der Website von Denja Amstutz.',
      'meta.404.title': 'Seite nicht gefunden - Denja Amstutz',
      'meta.404.desc': 'Diese Seite wurde nicht gefunden.',
      'nav.home': 'Startseite',
      'nav.works': 'Arbeiten',
      'nav.about': 'Über mich',
      'nav.contact': 'Kontakt',
      'nav.menu': 'Menü',
      'nav.main': 'Hauptnavigation',
      'nav.mobile': 'Mobile Navigation',
      'nav.quick': 'Schnellnavigation',
      'nav.footer': 'Footer-Navigation',
      'nav.legal': 'Rechtliches',
      'footer.nav': 'Navigation',
      'footer.contact': 'Kontakt',
      'footer.legal': 'Rechtliches',
      'footer.privacy': 'Datenschutz',
      'footer.imprint': 'Impressum',
      'footer.email': 'E-Mail',
      'footer.top': 'Nach oben',
      'home.intro.a': 'Momente,',
      'home.intro.b': 'die mir geblieben sind',
      'home.worksLabel': 'Multimediaproducer · Film & Fotografie',
      'home.worksTitle': 'Ausgewählte Arbeiten',
      'home.allWorks': 'Alle Arbeiten',
      'works.label': 'Ausgewählte Arbeiten / 2024—26',
      'works.title.a': 'Eine Sammlung',
      'works.title.b': 'visueller Momente',
      'works.copy': 'Eine Auswahl an Arbeiten aus den Bereichen Fotografie und Film, bei denen Licht, Handwerk und Storytelling im Zentrum stehen.',
      'works.filter': 'Projekte filtern',
      'works.all': 'Alle',
      'works.film': 'Film',
      'works.photo': 'Fotografie',
      'works.social': 'Social Media',
      'works.projects': 'Projekte',
      'works.view': 'Ansehen',
      'works.openFilm': 'Film ansehen',
      'works.openGallery': 'Galerie öffnen',
      'works.openFilmGallery': 'Film & Galerie ansehen',
      'works.openFeed': 'Feed ansehen',
      'works.closeGallery': 'Galerie schliessen',
      'works.closeStage': 'Bildansicht schliessen',
      'works.closeFeed': 'Feed schliessen',
      'reels.intro': 'Reels rund um Uhren, Schmuck und Events. Öffne ein Reel, um es gross zu sehen.',
      'reels.play': 'abspielen',
      'reels.prev': 'Vorheriges Reel',
      'reels.next': 'Nächstes Reel',
      'reels.close': 'Reel schliessen',
      'works.prev': 'Zurück',
      'works.next': 'Weiter',
      'works.prevWork': 'Vorherige Arbeit',
      'works.nextWork': 'Nächste Arbeit',
      'works.info': 'Info',
      'works.play': 'abspielen',
      'works.enlarge': 'vergrössern',
      'works.enlargeStill': 'Still vergrössern',
      'type.film': 'Film',
      'type.photo': 'Fotografie',
      'type.event': 'Event-Recap',
      'type.docPortrait': 'Dokumentarisches Porträt',
      'type.campaign': 'Kampagne',
      'type.portrait': 'Porträtfotografie',
      'type.report': 'Bericht',
      'type.eventPhoto': 'Eventfotografie',
      'type.doc': 'Dokumentarfilm',
      'type.reels': 'Reels',
      'contact.create.a': 'Gemeinsam',
      'contact.create.b': 'kreieren',
      'contact.topic': 'Worum geht es?',
      'contact.choose': 'Bitte wählen',
      'contact.other': 'Etwas anderes',
      'contact.message': 'Nachricht',
      'contact.send': 'Senden',
      'contact.sending': 'Wird gesendet …',
      'contact.sent': 'Danke dir! Ich melde mich bald bei dir.',
      'contact.fail': 'Das hat leider nicht geklappt. Schreib mir direkt an <a href="mailto:hello@denjaamstutz.ch">hello@denjaamstutz.ch</a>.',
      'contact.subject': 'Neue Anfrage über das Portfolio',
      'thanks.eyebrow': 'Nachricht gesendet',
      'thanks.close': 'Schliessen',
      'thanks.text': 'Schön, dass du dich meldest. Ich lese deine Nachricht in Ruhe und antworte dir persönlich, meistens innerhalb von zwei Tagen.',
      'thanks.title': 'Danke dir',
      'thanks.titleNamed': 'Danke dir, {name}',
      'error.title.a': 'Seite nicht',
      'error.title.b': 'gefunden',
      'error.game': 'Kleines Spiel',
      'error.back': 'Zurück zur Startseite',
      'error.idle': 'Die Bialetti steht auf dem Herd.',
      'error.heat': 'Es wird heiss.',
      'error.rise': 'Der Kaffee steigt.',
      'error.window': 'Jetzt.',
      'error.overflow': 'Sie kocht über.',
      'error.early': 'Zu früh. Noch zu dünn.',
      'error.good': 'Genau. Der Moment.',
      'error.late': 'Zu spät. Sie ist übergekocht.',
      'error.on': 'Der Herd ist an.',
      'error.off': 'Herd aus',
      'error.again': 'Noch einmal',
      'error.reduced': 'Der Herd bleibt aus.',
      'legal.label': 'Rechtliches',
      'privacy.asOf': 'Stand: 31. Dezember 2026',
      'card.simons.open': 'Beim Kaffee mit Simon öffnen',
      'card.bvlgari.open': 'Bvlgari Event Recap in Meggen öffnen',
      'card.hublot.open': 'Special Edition öffnen',
      'card.kanzlei.open': 'Kanzlei-Porträts öffnen',
      'card.yeli.open': 'Yeli öffnen',
      'card.eishockey.open': 'Eishockey-Projekt Superkraft statt Tabuthema öffnen',
      'card.bvlgariFotos.open': 'Bvlgari Golf Eventfotografie öffnen',
      'card.berlin.open': 'Berlin im Vorbeifahren öffnen',
      'card.hublotZenith.open': 'Hublot- und Zenith-Event öffnen',
      'card.embassy.open': 'Reel-Feed Embassy Kirchhofer Group öffnen'
    },
    en: {
      'meta.home.title': 'Denja Amstutz – Multimedia Producer | Film & Photography',
      'meta.home.desc': 'Denja Amstutz is a multimedia producer. Portfolio with film, photography and visual storytelling.',
      'meta.works.title': 'Work - Denja Amstutz',
      'meta.works.desc': 'Selected work across documentary film, events, drone, reels and product photography.',
      'meta.about.title': 'About me - Denja Amstutz',
      'meta.about.desc': 'About Denja Amstutz: photography, social media content and cinematic storytelling.',
      'meta.contact.title': 'Contact - Denja Amstutz',
      'meta.contact.desc': 'Get in touch with Denja Amstutz for multimedia production, film and photography.',
      'meta.privacy.title': 'Privacy Policy - Denja Amstutz',
      'meta.privacy.desc': 'Privacy policy of the website of Denja Amstutz.',
      'meta.imprint.title': 'Imprint – Denja Amstutz',
      'meta.imprint.desc': 'Imprint of the website of Denja Amstutz.',
      'meta.404.title': 'Page not found - Denja Amstutz',
      'meta.404.desc': 'This page could not be found.',
      'nav.home': 'Home',
      'nav.works': 'Work',
      'nav.about': 'About',
      'nav.contact': 'Contact',
      'nav.menu': 'Menu',
      'nav.main': 'Main navigation',
      'nav.mobile': 'Mobile navigation',
      'nav.quick': 'Quick navigation',
      'nav.footer': 'Footer navigation',
      'nav.legal': 'Legal',
      'footer.nav': 'Navigation',
      'footer.contact': 'Contact',
      'footer.legal': 'Legal',
      'footer.privacy': 'Privacy',
      'footer.imprint': 'Imprint',
      'footer.email': 'Email',
      'footer.top': 'Back to top',
      'home.intro.a': 'Moments',
      'home.intro.b': 'that stayed with me',
      'home.worksLabel': 'Multimedia producer · Film & Photography',
      'home.worksTitle': 'Selected work',
      'home.allWorks': 'All work',
      'works.label': 'Selected work / 2024—26',
      'works.title.a': 'A collection of',
      'works.title.b': 'visual moments',
      'works.copy': 'A selection of photography and film work centred on light, craft and storytelling.',
      'works.filter': 'Filter projects',
      'works.all': 'All',
      'works.film': 'Film',
      'works.photo': 'Photography',
      'works.social': 'Social Media',
      'works.projects': 'Projects',
      'works.view': 'View',
      'works.openFilm': 'Watch film',
      'works.openGallery': 'Open gallery',
      'works.openFilmGallery': 'View film & gallery',
      'works.openFeed': 'View feed',
      'works.closeGallery': 'Close gallery',
      'works.closeStage': 'Close image view',
      'works.closeFeed': 'Close feed',
      'reels.intro': 'Reels about watches, jewellery and events. Open a reel to view it larger.',
      'reels.play': 'play',
      'reels.prev': 'Previous reel',
      'reels.next': 'Next reel',
      'reels.close': 'Close reel',
      'works.prev': 'Back',
      'works.next': 'Next',
      'works.prevWork': 'Previous work',
      'works.nextWork': 'Next work',
      'works.info': 'Info',
      'works.play': 'play',
      'works.enlarge': 'enlarge',
      'works.enlargeStill': 'Enlarge still',
      'type.film': 'Film',
      'type.photo': 'Photography',
      'type.event': 'Event recap',
      'type.docPortrait': 'Documentary portrait',
      'type.campaign': 'Campaign',
      'type.portrait': 'Portrait photography',
      'type.report': 'Report',
      'type.eventPhoto': 'Event photography',
      'type.doc': 'Documentary',
      'type.reels': 'Reels',
      'contact.create.a': 'Create',
      'contact.create.b': 'together',
      'contact.topic': 'What’s this about?',
      'contact.choose': 'Please choose',
      'contact.other': 'Something else',
      'contact.message': 'Message',
      'contact.send': 'Send',
      'contact.sending': 'Sending …',
      'contact.sent': 'Thank you! I’ll get back to you soon.',
      'contact.fail': 'That didn’t work. Write me directly at <a href="mailto:hello@denjaamstutz.ch">hello@denjaamstutz.ch</a>.',
      'contact.subject': 'New enquiry via the portfolio',
      'thanks.eyebrow': 'Message sent',
      'thanks.close': 'Close',
      'thanks.text': 'Thanks for reaching out. I’ll read your message carefully and reply personally, usually within two days.',
      'thanks.title': 'Thank you',
      'thanks.titleNamed': 'Thank you, {name}',
      'error.title.a': 'Page not',
      'error.title.b': 'found',
      'error.game': 'Little game',
      'error.back': 'Back to the homepage',
      'error.idle': 'The Bialetti is on the stove.',
      'error.heat': 'It is heating up.',
      'error.rise': 'The coffee is rising.',
      'error.window': 'Now.',
      'error.overflow': 'It is boiling over.',
      'error.early': 'Too early. Still too thin.',
      'error.good': 'Yes. The moment.',
      'error.late': 'Too late. It has boiled over.',
      'error.on': 'The stove is on.',
      'error.off': 'Stove off',
      'error.again': 'Again',
      'error.reduced': 'The stove stays off.',
      'legal.label': 'Legal',
      'privacy.asOf': 'Updated: 31 December 2026',
      'card.simons.open': 'Open Simons Kaffee Rösterei',
      'card.bvlgari.open': 'Open Bvlgari event recap in Meggen',
      'card.hublot.open': 'Open Special Edition',
      'card.kanzlei.open': 'Open law firm portraits',
      'card.yeli.open': 'Open Yeli',
      'card.eishockey.open': 'Open ice hockey project Superpower instead of taboo',
      'card.bvlgariFotos.open': 'Open Bvlgari golf event photography',
      'card.berlin.open': 'Open Berlin im Vorbeifahren',
      'card.hublotZenith.open': 'Open Hublot and Zenith event',
      'card.embassy.open': 'Open reel feed Embassy Kirchhofer Group'
    }
  };

  const t = (key, lang = document.documentElement.lang || 'de') => {
    const pack = I18N[lang] || I18N.de;
    return pack[key] ?? I18N.de[key] ?? key;
  };

  const withTextDot = (target, dots, write) => {
    const kept = [...dots].map((dot) => dot.cloneNode(false));
    write();
    target.append(...kept);
  };

  const setSiteLang = (lang) => {
    const next = lang === 'en' ? 'en' : 'de';
    document.documentElement.lang = next;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key) return;
      const value = t(key, next);
      const rise = el.querySelector(':scope > .line-mask > .line-rise, :scope > .line-rise');
      const arrow = el.querySelector(':scope > .icon-arrow');
      const count = el.matches('.filter-button') ? el.querySelector(':scope > span:not(.icon-arrow)') : null;
      const keepDots = el.querySelectorAll('.text-dot');
      if (rise) {
        withTextDot(rise, keepDots, () => { rise.textContent = value; });
      } else if (el.classList.contains('ink-letters')) {
        const readable = el.querySelector('.sr-only');
        if (readable) readable.textContent = value;
        const live = el.querySelector('[aria-hidden="true"]');
        if (live) live.textContent = value;
        else el.textContent = value;
      } else if (arrow) {
        el.replaceChildren(document.createTextNode(`${value} `), arrow);
      } else if (count) {
        el.replaceChildren(document.createTextNode(`${value} `), count);
      } else {
        withTextDot(el, keepDots, () => { el.textContent = value; });
      }
    });

    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      el.getAttribute('data-i18n-attr').split(',').forEach((pair) => {
        const [attr, key] = pair.trim().split(':');
        if (attr && key) el.setAttribute(attr, t(key, next));
      });
    });

    document.querySelectorAll('[data-de][data-en], [data-de]').forEach((el) => {
      if (!el.hasAttribute('data-en') && !el.hasAttribute('data-de')) return;
      const value = el.getAttribute(`data-${next}`) || el.getAttribute('data-de');
      if (value == null) return;
      if (el.tagName === 'IMG') el.alt = value;
      else if (/<\/?[a-z][\s\S]*>/i.test(value)) el.innerHTML = value;
      else {
        const rise = el.querySelector(':scope > .line-mask > .line-rise, :scope > .line-rise');
        const keepDots = el.querySelectorAll('.text-dot');
        if (rise) withTextDot(rise, keepDots, () => { rise.textContent = value; });
        else withTextDot(el, keepDots, () => { el.textContent = value; });
      }
    });

    document.querySelectorAll('[data-lang-copy]').forEach((el) => {
      el.hidden = el.getAttribute('data-lang-copy') !== next;
    });

    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      const on = btn.getAttribute('data-set-lang') === next;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    const page = document.body.dataset.page || '';
    const titleKey = page ? `meta.${page}.title` : '';
    if (titleKey && I18N.de[titleKey]) document.title = t(titleKey, next);
    const desc = document.querySelector('meta[name="description"]');
    const descKey = page ? `meta.${page}.desc` : '';
    if (desc && descKey && I18N.de[descKey]) desc.setAttribute('content', t(descKey, next));

    document.querySelectorAll('.float-nav__home').forEach((el) => { el.setAttribute('aria-label', t('nav.home', next)); });
    document.querySelectorAll('.float-nav a:not(.float-nav__home)').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key, next);
    });
    const floatNav = document.querySelector('.float-nav');
    if (floatNav) floatNav.setAttribute('aria-label', t('nav.quick', next));

    try { localStorage.setItem('site-lang', next); } catch (e) { /* ignore */ }
    document.dispatchEvent(new CustomEvent('site:lang', { detail: { lang: next } }));
  };

  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => setSiteLang(btn.getAttribute('data-set-lang')));
  });

  let savedLang = 'de';
  try { savedLang = localStorage.getItem('site-lang') || 'de'; } catch (e) { savedLang = 'de'; }
  if (savedLang === 'en') setSiteLang('en');

  document.querySelectorAll('.split-title > span, .split-title > em, .section-heading h2').forEach((line) => {
    if (line.querySelector('.line-rise')) return;
    const rise = document.createElement('span');
    rise.className = 'line-rise';
    while (line.firstChild) rise.appendChild(line.firstChild);
    const mask = document.createElement('span');
    mask.className = 'line-mask';
    mask.appendChild(rise);
    line.appendChild(mask);
  });

  document.querySelectorAll('.ink-letters').forEach((root) => {
    const clone = root.cloneNode(true);
    clone.querySelectorAll('br').forEach((br) => br.replaceWith('\n'));
    const plain = clone.textContent;
    const live = document.createElement('span');
    live.setAttribute('aria-hidden', 'true');
    while (root.firstChild) live.appendChild(root.firstChild);
    const readable = document.createElement('span');
    readable.className = 'sr-only';
    readable.textContent = plain;
    root.append(live, readable);
    const texts = [];
    const walker = document.createTreeWalker(live, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return node.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      },
    });
    while (walker.nextNode()) texts.push(walker.currentNode);
    let index = 0;
    texts.forEach((node) => {
      const fragment = document.createDocumentFragment();
      for (const char of node.textContent) {
        if (char === ' ' || char === '\n') {
          fragment.appendChild(document.createTextNode(char));
          continue;
        }
        const span = document.createElement('span');
        span.className = 'ink-char';
        span.style.setProperty('--i', String(index));
        span.textContent = char;
        fragment.appendChild(span);
        index += 1;
      }
      node.parentNode.replaceChild(fragment, node);
    });
  });

  let scrollLocks = 0;
  let lockedScrollY = 0;
  const lockScroll = () => {
    if (scrollLocks++ > 0) return;
    lockedScrollY = window.scrollY || window.pageYOffset;
    document.body.style.top = `-${lockedScrollY}px`;
    document.body.classList.add('is-scroll-locked');
    document.documentElement.classList.add('is-scroll-locked');
  };
  const unlockScroll = () => {
    if (scrollLocks === 0 || --scrollLocks > 0) return;
    document.body.classList.remove('is-scroll-locked');
    document.documentElement.classList.remove('is-scroll-locked');
    document.body.style.top = '';
    window.scrollTo({ top: lockedScrollY, behavior: 'instant' });
  };
  document.addEventListener('touchmove', (event) => {
    if (!document.body.classList.contains('is-scroll-locked')) return;
    if (event.target.closest('.photo-stage__sheet.is-open, .lightbox__panel, .lightbox__stills, .reel-feed__panel, .mobile-menu, .select__list')) return;
    event.preventDefault();
  }, { passive: false });

  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: window.matchMedia('(max-width: 700px)').matches ? '0px 0px -32px 0px' : '0px 0px -200px 0px', threshold: 0 });

  revealElements.forEach((element) => revealObserver.observe(element));

  const menuToggles = document.querySelectorAll('[data-menu-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  if (menuToggles.length && mobileMenu) {
    let menuLocked = false;
    const setMenuOpen = (open) => {
      if (open && !menuLocked) { lockScroll(); menuLocked = true; }
      document.body.classList.toggle('is-menu-open', open);
      mobileMenu.classList.toggle('is-open', open);
      mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
      menuToggles.forEach((toggle) => toggle.setAttribute('aria-expanded', open ? 'true' : 'false'));
      if (!open && menuLocked) { unlockScroll(); menuLocked = false; }
    };
    menuToggles.forEach((toggle) => {
      toggle.addEventListener('click', () => {
        setMenuOpen(!document.body.classList.contains('is-menu-open'));
      });
    });
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && document.body.classList.contains('is-menu-open')) {
        setMenuOpen(false);
        menuToggles[0]?.focus();
      }
    });
    window.matchMedia('(min-width: 701px)').addEventListener('change', (event) => {
      if (event.matches) setMenuOpen(false);
    });
  }

  document.querySelectorAll('select[data-custom-select]').forEach((select) => {
    const wrap = document.createElement('div');
    wrap.className = 'select';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'select__button';
    button.setAttribute('aria-haspopup', 'listbox');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-labelledby', select.getAttribute('aria-labelledby'));
    const list = document.createElement('ul');
    list.className = 'select__list';
    list.setAttribute('role', 'listbox');
    list.tabIndex = -1;
    const items = [...select.options].map((option) => {
      const item = document.createElement('li');
      item.className = 'select__option';
      item.setAttribute('role', 'option');
      item.textContent = option.textContent;
      item.dataset.value = option.value || option.textContent;
      if (!option.value && option === select.options[0]) item.dataset.value = '';
      list.append(item);
      return item;
    });
    const sync = () => {
      const index = select.selectedIndex;
      button.textContent = select.options[index].textContent;
      button.classList.toggle('is-placeholder', !select.value);
      items.forEach((item, i) => item.setAttribute('aria-selected', String(i === index)));
    };
    const setOpen = (open) => {
      wrap.classList.toggle('is-open', open);
      button.setAttribute('aria-expanded', String(open));
    };
    button.addEventListener('click', () => setOpen(!wrap.classList.contains('is-open')));
    items.forEach((item, i) => item.addEventListener('click', () => {
      select.selectedIndex = i;
      sync();
      setOpen(false);
      button.focus();
    }));
    document.addEventListener('click', (event) => { if (!wrap.contains(event.target)) setOpen(false); });
    wrap.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') { setOpen(false); button.focus(); }
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        const next = Math.max(0, Math.min(items.length - 1, select.selectedIndex + (event.key === 'ArrowDown' ? 1 : -1)));
        select.selectedIndex = next;
        sync();
      }
    });
    select.addEventListener('change', sync);
    select.hidden = true;
    wrap.append(button, list);
    select.after(wrap);
    sync();
    document.addEventListener('site:lang', () => {
      items.forEach((item, i) => {
        const option = select.options[i];
        if (option) item.textContent = option.textContent;
      });
      sync();
    });
  });

  const siteHeader = document.querySelector('.site-header');
  const desktopQuery = window.matchMedia('(min-width: 701px)');
  if (siteHeader && !document.body.matches('.about-page, .kontakt-page')) {
    const links = siteHeader.querySelectorAll('.main-nav .nav-link');
    const floatNav = document.createElement('nav');
    floatNav.className = 'float-nav';
    floatNav.setAttribute('aria-label', t('nav.quick'));
    floatNav.setAttribute('aria-hidden', 'true');
    const home = siteHeader.querySelector('.wordmark');
    const items = [];
    if (home) {
      items.push({
        href: home.getAttribute('href'),
        cls: 'float-nav__home',
        label: t('nav.home'),
        html: home.querySelector('.wordmark__logo')?.outerHTML || ''
      });
    }
    links.forEach((link) => {
      const key = link.getAttribute('data-i18n') || 'nav.works';
      items.push({
        href: link.getAttribute('href'),
        key,
        text: t(key),
        cls: key === 'nav.contact' ? 'float-nav__cta' : '',
        active: link.classList.contains('is-active')
      });
    });
    items.forEach((item) => {
      const a = document.createElement('a');
      a.href = item.href;
      a.className = `float-nav__link ${item.cls}`.trim();
      a.tabIndex = -1;
      if (item.key) a.setAttribute('data-i18n', item.key);
      if (item.label) a.setAttribute('aria-label', item.label);
      if (item.html) a.innerHTML = item.html;
      else a.textContent = item.text;
      if (item.active) a.classList.add('is-active');
      floatNav.append(a);
    });
    document.body.append(floatNav);
    const floatLinks = [...floatNav.querySelectorAll('a')];
    const updateFloatNav = () => {
      const overlayOpen = document.body.classList.contains('is-scroll-locked');
      const show = desktopQuery.matches && !overlayOpen && window.scrollY > siteHeader.offsetHeight + 80;
      floatNav.classList.toggle('is-visible', show);
      floatNav.setAttribute('aria-hidden', String(!show));
      floatLinks.forEach((a) => { a.tabIndex = show ? 0 : -1; });
    };
    window.addEventListener('scroll', updateFloatNav, { passive: true });
    window.addEventListener('resize', updateFloatNav);
    new MutationObserver(updateFloatNav).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    updateFloatNav();
  }

  const thanksSignatureUrl = new URL('../assets/images/Unterschrift_Denja_Nachzeichnung.svg', document.querySelector('script[src*="main.js"]')?.src || document.baseURI).href;
  let thanksSignatureMarkup = null;
  const loadThanksSignature = () => {
    thanksSignatureMarkup = thanksSignatureMarkup || fetch(thanksSignatureUrl)
      .then((response) => response.text())
      .then((text) => text.trim());
    return thanksSignatureMarkup;
  };
  const mountThanksSignature = (host) => loadThanksSignature().then((markup) => {
    const uid = `thanks-schreib-maske-${Math.random().toString(36).slice(2, 9)}`;
    host.innerHTML = markup
      .replace(/id="thanks-schreib-maske"/g, `id="${uid}"`)
      .replace(/url\(#thanks-schreib-maske\)/g, `url(#${uid})`);
    if (reduceMotion) host.querySelector('.thanks__script')?.classList.add('is-drawn');
  });

  const showThanks = (name) => {
    const first = (name || '').trim().split(/\s+/)[0];
    const overlay = document.createElement('div');
    overlay.className = 'thanks';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'thanks-title');
    overlay.innerHTML = '<div class="thanks__backdrop" data-thanks-close></div>'
      + '<div class="thanks__panel">'
      + `<button class="thanks__close" type="button" data-thanks-close aria-label="${t('thanks.close')}">&times;</button>`
      + `<p class="thanks__eyebrow">${t('thanks.eyebrow')}</p>`
      + '<h2 class="thanks__title" id="thanks-title"></h2>'
      + `<p class="thanks__text">${t('thanks.text')}</p>`
      + '<div class="thanks__script-wrap" aria-hidden="true"></div>'
      + '</div>';
    const thanksTitle = overlay.querySelector('#thanks-title');
    thanksTitle.textContent = first
      ? t('thanks.titleNamed').replace('{name}', first)
      : t('thanks.title');
    thanksTitle.insertAdjacentHTML('beforeend', '<span class="text-dot" aria-hidden="true"></span>');
    document.body.append(overlay);
    lockScroll();
    const close = () => {
      overlay.classList.remove('is-open');
      document.removeEventListener('keydown', onKey);
      setTimeout(() => { overlay.remove(); unlockScroll(); }, 700);
    };
    const onKey = (event) => { if (event.key === 'Escape') close(); };
    overlay.querySelectorAll('[data-thanks-close]').forEach((el) => el.addEventListener('click', close));
    document.addEventListener('keydown', onKey);
    const openPanel = () => {
      overlay.classList.add('is-open');
      overlay.querySelector('.thanks__close')?.focus({ preventScroll: true });
    };
    mountThanksSignature(overlay.querySelector('.thanks__script-wrap'))
      .then(() => requestAnimationFrame(openPanel))
      .catch(() => requestAnimationFrame(openPanel));
  };

  const form = document.querySelector('[data-contact-form]');
  if (form) {
    loadThanksSignature();
    const status = document.querySelector('[data-contact-status]');
    const submit = form.querySelector('[type="submit"]');
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      submit.disabled = true;
      status.textContent = t('contact.sending');
      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });
        if (!response.ok) throw new Error(String(response.status));
        const senderName = new FormData(form).get('name');
        form.reset();
        form.querySelectorAll('select[data-custom-select]').forEach((select) => select.dispatchEvent(new Event('change')));
        status.textContent = t('contact.sent');
        showThanks(senderName);
      } catch (error) {
        status.innerHTML = t('contact.fail');
      } finally {
        submit.disabled = false;
      }
    });
  }

  const lockGrid = document.querySelector('.home-works__grid');
  if (lockGrid) {
    let start = null;
    let axis = null;
    let frozenLeft = 0;
    const freeze = () => { if (axis === 'y') lockGrid.scrollLeft = frozenLeft; };
    lockGrid.addEventListener('touchstart', (e) => {
      const t = e.touches[0];
      start = { x: t.clientX, y: t.clientY };
      axis = null;
      frozenLeft = lockGrid.scrollLeft;
    }, { passive: true });
    lockGrid.addEventListener('touchmove', (e) => {
      if (!start || axis) return;
      const t = e.touches[0];
      const dx = Math.abs(t.clientX - start.x);
      const dy = Math.abs(t.clientY - start.y);
      if (dx < 6 && dy < 6) return;
      axis = dy > dx * 0.8 ? 'y' : 'x';
      if (axis === 'y') {
        lockGrid.style.overflowX = 'hidden';
        lockGrid.style.scrollSnapType = 'none';
      }
    }, { passive: true });
    const release = () => {
      freeze();
      lockGrid.style.overflowX = '';
      lockGrid.style.scrollSnapType = '';
      start = null;
      axis = null;
    };
    lockGrid.addEventListener('touchend', release, { passive: true });
    lockGrid.addEventListener('touchcancel', release, { passive: true });
    lockGrid.addEventListener('scroll', freeze, { passive: true });
  }

  const footerAnim = document.querySelector('.page-footer--reveal, .page-footer--rise');
  if (footerAnim) {
    const hiddenBehind = footerAnim.classList.contains('page-footer--reveal');
    const pageMain = document.querySelector('main');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      footerAnim.classList.add('is-revealed');
    } else {
      let footerTicking = false;
      let footerTarget = 0;
      let footerCurrent = 0;
      let footerRaf = 0;
      const easeFooter = () => {
        footerCurrent += (footerTarget - footerCurrent) * 0.045;
        if (Math.abs(footerTarget - footerCurrent) < 0.001) footerCurrent = footerTarget;
        footerAnim.style.setProperty('--footer-p', footerCurrent.toFixed(4));
        footerRaf = footerCurrent === footerTarget ? 0 : window.requestAnimationFrame(easeFooter);
      };
      const updateFooterProgress = () => {
        footerTicking = false;
        const footerHeight = footerAnim.offsetHeight || 1;
        const top = hiddenBehind && pageMain ? Math.max(0, pageMain.getBoundingClientRect().bottom) : footerAnim.getBoundingClientRect().top;
        const visible = Math.min(footerHeight, Math.max(0, window.innerHeight - top));
        const ratio = visible / footerHeight;
        footerTarget = Math.min(1, Math.max(0, (ratio - 0.6) / 0.4));
        if (!footerRaf) footerRaf = window.requestAnimationFrame(easeFooter);
        if (ratio > 0.3) footerAnim.classList.add('is-revealed');
        else if (ratio < 0.05) footerAnim.classList.remove('is-revealed');
      };
      const queueFooterProgress = () => {
        if (footerTicking) return;
        footerTicking = true;
        window.requestAnimationFrame(updateFooterProgress);
      };
      window.addEventListener('scroll', queueFooterProgress, { passive: true });
      window.addEventListener('resize', queueFooterProgress);
      updateFooterProgress();
    }
  }

  document.querySelectorAll('.page-footer__copy').forEach((el) => {
    el.textContent = `© ${new Date().getFullYear()} Denja Amstutz`;
  });

  const lightbox = document.querySelector('[data-lightbox-dialog]');
  const lightboxTriggers = document.querySelectorAll('[data-lightbox]');
  if (lightbox && lightboxTriggers.length) {
    const featureContainer = lightbox.querySelector('[data-lightbox-feature]');
    const stillsContainer = lightbox.querySelector('[data-lightbox-stills]');
    const titleElement = lightbox.querySelector('[data-lightbox-title]');
    const descriptionElement = lightbox.querySelector('[data-lightbox-description]');
    const stage = lightbox.querySelector('[data-photo-stage]');
    const stageSlides = lightbox.querySelector('[data-stage-slides]');
    const stageSheet = lightbox.querySelector('[data-stage-sheet]');
    const stageInfoButton = lightbox.querySelector('[data-stage-info]');
    let stageImages = [];
    let stageIndex = 0;
    let stageBusy = false;
    let stageWheelLock = 0;
    let activeTrigger;
    let closeTimer;

    const youtubeId = (src) => {
      const match = src.match(/(?:youtube\.com\/embed\/|youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/);
      return match ? match[1] : null;
    };

    const vimeoParts = (src) => {
      const idMatch = src.match(/(?:player\.vimeo\.com\/video\/|vimeo\.com\/)(\d+)/);
      if (!idMatch) return null;
      const hash = src.match(/[?&]h=([a-f0-9]+)/i);
      return { id: idMatch[1], hash: hash ? hash[1] : '' };
    };

    const detectType = (src) => {
      if (youtubeId(src)) return 'youtube';
      if (vimeoParts(src)) return 'vimeo';
      if (/\.(mp4|webm|mov)(\?|$)/i.test(src)) return 'video';
      return 'image';
    };

    const mediaUrl = (src, type, autoplay = false) => {
      if (type === 'youtube') {
        const params = new URLSearchParams({ mute: '1' });
        if (autoplay) params.set('autoplay', '1');
        return `https://www.youtube-nocookie.com/embed/${youtubeId(src)}?${params}`;
      }
      if (type === 'vimeo') {
        const { id, hash } = vimeoParts(src);
        const params = new URLSearchParams({ dnt: '1' });
        if (hash) params.set('h', hash);
        if (autoplay) {
          params.set('autoplay', '1');
          params.set('muted', '1');
        }
        return `https://player.vimeo.com/video/${id}?${params}`;
      }
      return src;
    };

    const parseSlides = (trigger) => {
      const gallery = (trigger.dataset.gallery || '').split('|').map((item) => item.trim()).filter(Boolean);
      const lang = document.documentElement.lang === 'en' ? 'en' : 'de';
      const captionSource = lang === 'en' && trigger.dataset.captionsEn ? trigger.dataset.captionsEn : trigger.dataset.captions;
      const captions = (captionSource || '').split('|').map((item) => item.trim());
      const sources = [];

      if (trigger.dataset.mediaSrc) sources.push(trigger.dataset.mediaSrc);
      gallery.forEach((src) => {
        if (src !== trigger.dataset.mediaSrc) sources.push(src);
      });

      return sources.map((src, index) => {
        const type = trigger.dataset.mediaSrc && index === 0 && trigger.dataset.mediaType
          ? trigger.dataset.mediaType
          : detectType(src);
        const caption = captions.some(Boolean)
          ? (captions[index] || '')
          : (index === 0 ? (trigger.dataset.description || '') : '');
        return { src, type, caption };
      });
    };

    const isVideoSlide = (slide) => slide.type === 'youtube' || slide.type === 'vimeo' || slide.type === 'video';

    const createMedia = (slide, projectTitle, autoplay) => {
      const isEmbeddedVideo = slide.type === 'youtube' || slide.type === 'vimeo';
      const isVideo = slide.type === 'video';
      const media = document.createElement(isEmbeddedVideo ? 'iframe' : (isVideo ? 'video' : 'img'));
      media.src = mediaUrl(slide.src, slide.type, autoplay);
      if (isEmbeddedVideo) {
        media.title = `${projectTitle} ${t('works.play')}`;
        media.allow = 'autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share';
        media.allowFullscreen = true;
        media.referrerPolicy = 'strict-origin-when-cross-origin';
      } else if (isVideo) {
        media.controls = true;
        media.muted = true;
        media.defaultMuted = true;
        media.setAttribute('muted', '');
        media.autoplay = autoplay;
        media.playsInline = true;
      } else {
        media.alt = slide.caption || projectTitle;
      }
      return media;
    };

    const setStageInfo = (open) => {
      stageSheet.classList.toggle('is-open', open);
      stageSheet.setAttribute('aria-hidden', String(!open));
      stageInfoButton.setAttribute('aria-expanded', String(open));
      stageInfoButton.querySelector('[data-stage-info-label]').textContent = open ? t('thanks.close') : t('works.info');
    };

    const makeStageSlide = (slide, projectTitle) => {
      const figure = document.createElement('figure');
      figure.className = 'photo-stage__slide';
      figure.append(createMedia(slide, projectTitle, false));
      return figure;
    };

    const stageStack = [];

    const layoutStack = () => {
      stageStack.forEach((slide, k) => {
        const depth = stageStack.length - 1 - k;
        slide.style.zIndex = String(k + 1);
        slide.style.setProperty('--d', depth);
      });
    };

    const addStageSlide = (index, { entering = false } = {}) => {
      const slide = makeStageSlide(stageImages[index], titleElement.textContent);
      slide.dataset.index = String(index);
      slide.style.setProperty('--ox', `${(((index * 37) % 7) - 3) * 4.5 || 6}%`);
      slide.style.setProperty('--oy', `${(((index * 53) % 5) - 2) * 3 || -4}%`);
      slide.style.setProperty('--r', `${(((index * 29) % 9) - 4) * 0.9 || 2}deg`);
      if (entering) slide.classList.add('is-entering');
      stageSlides.append(slide);
      stageStack.push(slide);
      return slide;
    };

    const showStage = (target, direction) => {
      if (!stageImages.length) return;
      const next = (target + stageImages.length) % stageImages.length;
      if (stageStack.length && (stageBusy || next === stageIndex)) return;
      const wait = reduceMotion ? 0 : 1100;
      if (direction > 0 || !stageStack.length) {
        const slide = addStageSlide(next, { entering: stageStack.length > 0 });
        layoutStack();
        void slide.offsetWidth;
        slide.classList.remove('is-entering');
        if (stageStack.length > 5) {
          const oldest = stageStack.shift();
          oldest.classList.add('is-gone');
          window.setTimeout(() => oldest.remove(), wait);
        }
      } else {
        stageBusy = true;
        const top = stageStack.pop();
        top.classList.add('is-exiting');
        if (!stageStack.length || Number(stageStack[stageStack.length - 1].dataset.index) !== next) {
          addStageSlide(next);
        }
        layoutStack();
        window.setTimeout(() => { top.remove(); stageBusy = false; }, wait);
      }
      stageIndex = next;
      lightbox.querySelector('[data-stage-index]').textContent = String(next + 1).padStart(2, '0');
      [next + 1, next - 1].forEach((n) => {
        const neighbour = stageImages[(n + stageImages.length) % stageImages.length];
        if (neighbour) new Image().src = neighbour.src;
      });
    };

    const renderStage = (projectTitle, copy, images, start = 0, overlay = false) => {
      stageImages = images;
      stageIndex = start;
      stageBusy = false;
      stageSlides.replaceChildren();
      stageStack.length = 0;
      setStageInfo(false);
      lightbox.querySelector('[data-stage-title]').textContent = projectTitle;
      lightbox.querySelector('[data-stage-project]').textContent = projectTitle;
      lightbox.querySelector('[data-stage-total]').textContent = String(images.length).padStart(2, '0');
      lightbox.querySelector('[data-stage-description]').innerHTML = copy ? copy.innerHTML.trim() : '';
      stageInfoButton.hidden = !copy;
      stage.classList.toggle('is-overlay', overlay);
      stage.hidden = false;
      showStage(start, 1);
      if (overlay) {
        void stage.offsetWidth;
        stage.classList.add('is-shown');
        stage.querySelector('[data-stage-close]').focus({ preventScroll: true });
      }
    };

    const closeStageOverlay = () => {
      stage.classList.remove('is-shown');
      window.setTimeout(() => {
        if (stage.classList.contains('is-shown')) return;
        stage.hidden = true;
        stageSlides.replaceChildren();
        stageStack.length = 0;
      }, 900);
    };

    const renderProject = (trigger) => {
      const card = trigger.closest('.project-card');
      const projectTitle = card.querySelector('h3').textContent;
      const copy = card.querySelector('.project-card__description');
      const slides = parseSlides(trigger);
      const videos = slides.filter(isVideoSlide);
      const images = slides.filter((slide) => !isVideoSlide(slide));
      const isPhotography = !videos.length;
      const isMixed = videos.length > 0 && images.length > 0;

      lightbox.classList.toggle('is-photography', isPhotography);
      lightbox.classList.toggle('is-mixed', isMixed);
      featureContainer.replaceChildren();
      stillsContainer.replaceChildren();
      stage.classList.remove('is-shown', 'is-overlay');
      stage.hidden = true;
      stageSlides.replaceChildren();
      stageStack.length = 0;
      titleElement.textContent = projectTitle;

      if (isPhotography) {
        stillsContainer.hidden = true;
        renderStage(projectTitle, copy, images);
        return;
      }

      videos.forEach((slide, index) => {
        featureContainer.append(createMedia(slide, projectTitle, index === 0 && slide.type === 'youtube'));
      });
      images.forEach((slide, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'lightbox__still';
        button.setAttribute('aria-label', slide.caption ? `${slide.caption} ${t('works.enlarge')}` : t('works.enlargeStill'));
        button.append(createMedia(slide, projectTitle, false));
        button.addEventListener('click', () => renderStage(projectTitle, copy, images, index, true));
        stillsContainer.append(button);
      });
      stillsContainer.hidden = !images.length;

      const descriptionHtml = copy?.innerHTML.trim() || '';
      const descriptionText = copy?.textContent.trim() || videos[0]?.caption || '';
      if (copy?.querySelector('p')) descriptionElement.innerHTML = descriptionHtml;
      else descriptionElement.textContent = descriptionText;
      descriptionElement.hidden = !descriptionText;
      lightbox.querySelector('.lightbox__panel').scrollTop = 0;
    };

    const openLightbox = (trigger) => {
      window.clearTimeout(closeTimer);
      activeTrigger = trigger;
      renderProject(trigger);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      if (!document.body.classList.contains('is-lightbox-open')) lockScroll();
      document.body.classList.add('is-lightbox-open');
      (lightbox.classList.contains('is-photography') ? stage.querySelector('[data-stage-close]') : lightbox.querySelector('.lightbox__close')).focus({ preventScroll: true });
    };

    const closeLightbox = () => {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      if (document.body.classList.contains('is-lightbox-open')) unlockScroll();
      document.body.classList.remove('is-lightbox-open');
      if (location.hash) history.replaceState(null, '', location.pathname + location.search);
      window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(() => {
        if (lightbox.classList.contains('is-open')) return;
        featureContainer.replaceChildren();
        stillsContainer.replaceChildren();
        stage.classList.remove('is-shown');
        stage.hidden = true;
        stageSlides.replaceChildren();
        stageStack.length = 0;
        activeTrigger?.focus();
      }, 850);
    };

    lightboxTriggers.forEach((trigger) => {
      trigger.addEventListener('click', (event) => {
        event.preventDefault();
        openLightbox(trigger);
        const projectId = trigger.closest('.project-card')?.id;
        if (projectId) history.replaceState(null, '', `#${projectId}`);
      });
    });
    const openFromHash = () => {
      const id = decodeURIComponent(location.hash.replace(/^#/, ''));
      if (!id) return;
      const card = document.getElementById(id);
      if (!card?.classList.contains('project-card')) return;
      const trigger = card.querySelector('[data-lightbox], [data-reel-feed]');
      if (!trigger) return;
      if (trigger.hasAttribute('data-lightbox')) openLightbox(trigger);
      else trigger.click();
    };
    window.setTimeout(openFromHash);
    window.addEventListener('hashchange', openFromHash);
    document.addEventListener('site:lang', () => {
      if (!lightbox.classList.contains('is-open') || !activeTrigger) return;
      const stageWasOpen = !stage.hidden;
      const overlay = stage.classList.contains('is-overlay');
      const photography = lightbox.classList.contains('is-photography');
      const index = stageIndex;
      const infoOpen = stageSheet.classList.contains('is-open');
      renderProject(activeTrigger);
      if (stageWasOpen && overlay) {
        const copy = activeTrigger.closest('.project-card')?.querySelector('.project-card__description');
        const images = parseSlides(activeTrigger).filter((slide) => !isVideoSlide(slide));
        renderStage(titleElement.textContent, copy, images, index, true);
      } else if (stageWasOpen && photography && index) {
        showStage(index, 1);
      }
      if (infoOpen) setStageInfo(true);
    });
    lightbox.querySelectorAll('[data-lightbox-close]').forEach((closeButton) => closeButton.addEventListener('click', closeLightbox));
    stage.querySelector('[data-stage-close]').addEventListener('click', () => {
      if (stage.classList.contains('is-overlay')) closeStageOverlay();
      else closeLightbox();
    });
    stageInfoButton.addEventListener('click', () => setStageInfo(!stageSheet.classList.contains('is-open')));
    lightbox.querySelector('[data-stage-next]').addEventListener('click', () => showStage(stageIndex + 1, 1));
    lightbox.querySelector('[data-stage-prev]').addEventListener('click', () => showStage(stageIndex - 1, -1));
    stage.addEventListener('wheel', (event) => {
      event.preventDefault();
      const now = Date.now();
      if (now - stageWheelLock < 1000 || Math.abs(event.deltaY) < 8) return;
      stageWheelLock = now;
      showStage(stageIndex + (event.deltaY > 0 ? 1 : -1), event.deltaY > 0 ? 1 : -1);
    }, { passive: false });
    let stageTouch = null;
    stage.addEventListener('touchstart', (event) => {
      if (event.target.closest('.photo-stage__sheet')) { stageTouch = null; return; }
      stageTouch = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    }, { passive: true });
    stage.addEventListener('touchmove', (event) => {
      if (!stageTouch || event.target.closest('.photo-stage__sheet')) return;
      event.preventDefault();
    }, { passive: false });
    stage.addEventListener('touchend', (event) => {
      if (!stageTouch) return;
      const dx = event.changedTouches[0].clientX - stageTouch.x;
      const dy = event.changedTouches[0].clientY - stageTouch.y;
      stageTouch = null;
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);
      if (absX < 48 && absY < 48) return;
      if (absY >= absX) showStage(stageIndex + (dy > 0 ? 1 : -1), dy > 0 ? 1 : -1);
      else showStage(stageIndex + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    }, { passive: true });
    document.addEventListener('keydown', (event) => {
      if (!lightbox.classList.contains('is-open')) return;
      const stageActive = !stage.hidden;
      if (event.key === 'Escape') {
        if (stageActive && stageSheet.classList.contains('is-open')) setStageInfo(false);
        else if (stageActive && stage.classList.contains('is-overlay')) closeStageOverlay();
        else closeLightbox();
        return;
      }
      if (!stageActive) return;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') showStage(stageIndex + 1, 1);
      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') showStage(stageIndex - 1, -1);
    });
  }

  const backgroundVideo = document.querySelector('.contact-canvas__media video');
  if (backgroundVideo) {
    if (reduceMotion) backgroundVideo.pause();
    else backgroundVideo.play()?.catch(() => {});
  }

  const hero = document.querySelector('.hero');
  if (hero) {
    const clips = [...hero.querySelectorAll('[data-hero-clip]')];
    const video = clips[0];

    const openHero = () => hero.classList.add('is-open');
    if (reduceMotion) {
      openHero();
      clips.forEach((clip) => clip.pause());
    } else {
      window.requestAnimationFrame(() => window.requestAnimationFrame(openHero));
      video?.play()?.catch(() => {});
      if (clips.length > 1) {
        let current = 0;
        const loadRest = () => {
          if (video.currentTime < 1.5) return;
          video.removeEventListener('timeupdate', loadRest);
          clips.slice(1).forEach((clip) => {
            clip.preload = 'auto';
            clip.load();
          });
        };
        video.addEventListener('timeupdate', loadRest);

        clips.forEach((clip, index) => {
          clip.addEventListener('ended', () => {
            if (index !== current) return;
            const next = (current + 1) % clips.length;
            const nextClip = clips[next];
            if (nextClip.readyState < 3) {
              clip.currentTime = 0;
              clip.play()?.catch(() => {});
              return;
            }
            nextClip.currentTime = 0;
            nextClip.play()?.catch(() => {});
            nextClip.classList.add('is-active');
            clip.classList.remove('is-active');
            current = next;
          });
        });
      }
    }

    if (!reduceMotion) {
      const updateHeroScroll = () => {
        const rect = hero.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, -rect.top / Math.max(rect.height, 1)));
        hero.style.setProperty('--hero-progress', progress.toFixed(3));
      };
      updateHeroScroll();
      window.addEventListener('scroll', updateHeroScroll, { passive: true });
    }
  }

  const errorPanel = document.querySelector('.error-panel');
  const moka = document.querySelector('[data-moka]');
  if (errorPanel) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const openPanel = () => errorPanel.classList.add('is-open');
    if (reduceMotion) openPanel();
    else window.requestAnimationFrame(() => window.requestAnimationFrame(openPanel));

    if (moka) {
      const status = moka.querySelector('[data-moka-status]');
      const toggle = moka.querySelector('[data-moka-toggle]');
      const windowStart = 5200;
      const windowEnd = 7000;
      const burntAt = 8800;
      let frame = 0;
      let startedAt = 0;
      let brewing = false;
      let statusKey = 'error.idle';
      let buttonKey = 'error.off';
      const paintMoka = () => {
        status.textContent = t(statusKey);
        toggle.textContent = t(buttonKey);
      };

      const setLevel = (elapsed) => {
        let level = 0;
        if (elapsed < 2800) level = (elapsed / 2800) * .12;
        else if (elapsed < windowStart) level = .12 + ((elapsed - 2800) / (windowStart - 2800)) * .7;
        else if (elapsed < windowEnd) level = .82 + ((elapsed - windowStart) / (windowEnd - windowStart)) * .12;
        else level = .94 + ((elapsed - windowEnd) / 1800) * .26;
        moka.style.setProperty('--moka-level', Math.min(level, 1.18).toFixed(3));
      };

      const stopBrew = () => {
        brewing = false;
        window.cancelAnimationFrame(frame);
      };

      const finish = (result) => {
        stopBrew();
        moka.dataset.state = result;
        statusKey = { early: 'error.early', good: 'error.good', late: 'error.late' }[result];
        buttonKey = 'error.again';
        paintMoka();
      };

      const tick = (now) => {
        if (!brewing) return;
        const elapsed = now - startedAt;
        setLevel(elapsed);
        if (elapsed < 2200) {
          moka.dataset.state = 'heat';
          statusKey = 'error.heat';
        } else if (elapsed < windowStart) {
          moka.dataset.state = 'rise';
          statusKey = 'error.rise';
        } else if (elapsed < windowEnd) {
          moka.dataset.state = 'window';
          statusKey = 'error.window';
        } else if (elapsed < burntAt) {
          moka.dataset.state = 'overflow';
          statusKey = 'error.overflow';
        } else {
          finish('late');
          return;
        }
        paintMoka();
        frame = window.requestAnimationFrame(tick);
      };

      const startBrew = () => {
        stopBrew();
        brewing = true;
        startedAt = performance.now();
        moka.dataset.state = 'heat';
        statusKey = 'error.on';
        buttonKey = 'error.off';
        paintMoka();
        frame = window.requestAnimationFrame(tick);
      };

      toggle.addEventListener('click', () => {
        if (!brewing) {
          startBrew();
          return;
        }
        const elapsed = performance.now() - startedAt;
        if (elapsed < windowStart) finish('early');
        else if (elapsed < windowEnd) finish('good');
        else finish('late');
      });

      if (reduceMotion) {
        moka.dataset.state = 'idle';
        statusKey = 'error.reduced';
        paintMoka();
        toggle.hidden = true;
      } else {
        paintMoka();
        window.setTimeout(startBrew, 1600);
      }
      document.addEventListener('site:lang', paintMoka);
    }
  }

  const filterButtons = document.querySelectorAll('.filter-button');
  const projectCards = document.querySelectorAll('.project-card');
  if (filterButtons.length && projectCards.length) {
    let filterTimer;

    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const selectedFilter = button.getAttribute('data-filter');

        filterButtons.forEach((filterButton) => {
          const isActive = filterButton === button;
          filterButton.classList.toggle('is-active', isActive);
          filterButton.setAttribute('aria-pressed', isActive);
        });

        window.clearTimeout(filterTimer);
        projectCards.forEach((card) => card.classList.add('is-filtering'));

        filterTimer = window.setTimeout(() => {
          projectCards.forEach((card) => {
            const categories = (card.getAttribute('data-category') || '').trim().split(/\s+/).filter(Boolean);
            const isReel = categories.includes('reels');
            const shouldShow = selectedFilter === 'all'
              || (selectedFilter === 'social' && (categories.includes('social') || isReel))
              || categories.includes(selectedFilter);
            card.classList.toggle('is-hidden', !shouldShow);
            card.classList.remove('is-filtering');
          });
        }, 300);
      });
    });
  }

  const reelFeed = document.querySelector('.reel-feed');
  const reelGrid = document.querySelector('[data-reel-grid]');
  if (reelFeed && reelGrid) {
    const posterUrl = (file, so, width = 540, height = 960) => (
      `https://res.cloudinary.com/zl2rykvk/video/upload/so_${so},w_${width},h_${height},c_fill,g_auto,f_jpg,q_auto/${file}.jpg`
    );

    const cloudinaryVideo = (file, version, meta) => ({
      title: meta.title,
      titleEn: meta.titleEn || meta.title,
      alt: meta.alt,
      altEn: meta.altEn || meta.alt,
      handle: meta.handle,
      file,
      so: meta.so,
      poster: posterUrl(file, meta.so),
      src: `https://res.cloudinary.com/zl2rykvk/video/upload/q_auto,w_720,f_mp4/v${version}/${file}.mp4`
    });
    const reelText = (item, key) => (document.documentElement.lang === 'en' ? item[`${key}En`] : item[key]) || item[key] || '';

    const reelFeeds = {
      'embassy-kirchhofer': {
        title: 'Embassy Kirchhofer Group',
        handle: '@embassy_jewel_ag',
        items: [
          cloudinaryVideo('video_26', '1789981743', {
            title: 'Blancpain Unboxing',
            titleEn: 'Blancpain unboxing',
            alt: 'Offene Blancpain-Holzkassette mit Uhr, Weinflasche und Gläsern',
            altEn: 'Open Blancpain wooden case with watch, wine bottle and glasses',
            so: 3.6
          }),
          cloudinaryVideo('video_24', '1789981743', {
            title: 'Van Cleef & Arpels Unboxing',
            titleEn: 'Van Cleef & Arpels unboxing',
            alt: 'Weisse Van-Cleef-&-Arpels-Schachtel mit hellgrüner Schleife vor einer Schmuckvitrine',
            altEn: 'White Van Cleef & Arpels box with a light green ribbon in front of a jewellery display',
            so: 0.7
          }),
          cloudinaryVideo('video', '1789981742', {
            title: 'Amacord Embassy Event',
            titleEn: 'Amacord Embassy event',
            alt: 'Empfang in einer Boutique, Mann im beerenfarbenen Anzug vor einer Schmuckvitrine',
            altEn: 'Reception in a boutique, a man in a berry-coloured suit in front of a jewellery display',
            so: 1.5
          }),
          cloudinaryVideo('video_20', '1789981739', {
            title: 'Winter am See mit Blancpain',
            titleEn: 'Winter by the lake with Blancpain',
            alt: 'Heisse Schokolade im Schnee am See, Uhr am Handgelenk',
            altEn: 'Hot chocolate in the snow by the lake, watch on the wrist',
            so: 2.4
          }),
          cloudinaryVideo('video_16', '1789981740', {
            title: 'Bvlgari High Jewelry',
            titleEn: 'Bvlgari High Jewelry',
            alt: 'Goldene Bvlgari-Armreifen am Handgelenk',
            altEn: 'Gold Bvlgari bracelets on the wrist',
            so: 5
          }),
          cloudinaryVideo('video_15', '1789981738', {
            title: 'Manufakturbesuch Arnold & Son',
            titleEn: 'Manufacture visit Arnold & Son',
            alt: 'Schwarzer Bentley Bentayga frontal im Abendlicht',
            altEn: 'Black Bentley Bentayga from the front in evening light',
            so: 0.7
          }),
          cloudinaryVideo('video_23', '1789981740', {
            title: 'Van Cleef & Arpels Unboxing',
            titleEn: 'Van Cleef & Arpels unboxing',
            alt: 'Geöffnete Van-Cleef-&-Arpels-Box mit weisser Schleife',
            altEn: 'Open Van Cleef & Arpels box with a white ribbon',
            so: 5
          }),
          cloudinaryVideo('video_11', '1789981736', {
            title: 'Auf dem See mit Breitling',
            titleEn: 'On the lake with Breitling',
            alt: 'Uhr am Handgelenk, Blick über den See zu den Bergen',
            altEn: 'Watch on the wrist, view across the lake to the mountains',
            so: 3.6
          }),
          cloudinaryVideo('video_8', '1789981736', {
            title: 'Zenith Festtage',
            titleEn: 'Zenith holidays',
            alt: 'Zenith-Uhr in geöffneter Holzkassette neben einem Weihnachtsbaum',
            altEn: 'Zenith watch in an open wooden case beside a Christmas tree',
            so: 5
          }),
          cloudinaryVideo('video_1', '1789981733', {
            title: 'Bentley Blancpain',
            titleEn: 'Bentley Blancpain',
            alt: 'Hand mit Uhr und Ring am Lenkrad eines Bentley',
            altEn: 'Hand with watch and ring on the steering wheel of a Bentley',
            so: 1.5
          }),
          cloudinaryVideo('video_7', '1789981735', {
            title: 'Serpenti Try on',
            titleEn: 'Serpenti try-on',
            alt: 'Mehrere Bvlgari-Armreifen am Handgelenk über einer Boutique-Vitrine',
            altEn: 'Several Bvlgari bracelets on the wrist above a boutique display',
            so: 5
          }),
          cloudinaryVideo('video_13', '1789981737', {
            title: 'Auf dem See mit Ulysse Nardin',
            titleEn: 'On the lake with Ulysse Nardin',
            alt: 'Drei Uhren in einem orangen Koffer auf einem Tretboot',
            altEn: 'Three watches in an orange case on a pedal boat',
            so: 2.4
          }),
          cloudinaryVideo('video_21', '1789981739', {
            title: 'TAG Heuer Unboxing',
            titleEn: 'TAG Heuer unboxing',
            alt: 'Geöffnete TAG-Heuer-Box mit schwarzem Etui auf dem Tisch',
            altEn: 'Open TAG Heuer box with a black case on the table',
            so: 3.6
          }),
          cloudinaryVideo('video_3', '1789981734', {
            title: 'Bvlgari Serpenti in Paris',
            titleEn: 'Bvlgari Serpenti in Paris',
            alt: 'Frau fotografiert den Eiffelturm, Uhr und Armreif am Handgelenk',
            altEn: 'Woman photographing the Eiffel Tower, watch and bracelet on the wrist',
            so: 1.5
          }),
          cloudinaryVideo('video_18', '1789981739', {
            title: 'Zenith Unboxing',
            titleEn: 'Zenith unboxing',
            alt: 'Grüne Zenith-Uhr in geöffneter Box, Logo im Deckel',
            altEn: 'Green Zenith watch in an open box, logo in the lid',
            so: 2.4
          }),
          cloudinaryVideo('video_19', '1789981739', {
            title: 'Bvlgari Afternoon Tea',
            titleEn: 'Bvlgari afternoon tea',
            alt: 'Afternoon-Tea-Menü auf dem Tisch, Uhr am Handgelenk',
            altEn: 'Afternoon tea menu on the table, watch on the wrist',
            so: 3.6
          }),
          cloudinaryVideo('video_5', '1789981735', {
            title: 'Franck Muller am Wasser',
            titleEn: 'Franck Muller by the water',
            alt: 'Frau mit rechteckiger Uhr am Handgelenk vor klarem Seewasser',
            altEn: 'Woman with a rectangular watch on the wrist in front of clear lake water',
            so: 1.5
          }),
          cloudinaryVideo('video_10', '1789981736', {
            title: 'Tray of Watches',
            titleEn: 'Tray of watches',
            alt: 'Tablett mit Uhren in der Draufsicht',
            altEn: 'Tray of watches seen from above',
            so: 5
          }),
          cloudinaryVideo('video_12', '1789981737', {
            title: 'Auf dem See mit Tudor',
            titleEn: 'On the lake with Tudor',
            alt: 'Mann mit Embassy-Tasche am Nationalquai in Luzern, Pedalos am Ufer',
            altEn: 'Man with an Embassy bag on the Nationalquai in Lucerne, pedal boats at the shore',
            so: 1.5
          }),
          cloudinaryVideo('video_22', '1789981740', {
            title: 'Bentley Event Luzern',
            titleEn: 'Bentley event Lucerne',
            alt: 'Uhr in Nahaufnahme neben einer Weinflasche',
            altEn: 'Close-up of a watch beside a wine bottle',
            so: 5
          }),
          cloudinaryVideo('video_6', '1789981735', {
            title: 'Franck Muller am See',
            titleEn: 'Franck Muller by the lake',
            alt: 'Franck-Muller-Uhr am Handgelenk vor dem Geländer am Seeufer',
            altEn: 'Franck Muller watch on the wrist in front of the railing by the lakeshore',
            so: 2.4
          }),
          cloudinaryVideo('video_14', '1789981737', {
            title: 'Zenith Unboxing',
            titleEn: 'Zenith unboxing',
            alt: 'Zenith-Chronograph in der geöffneten Kassette',
            altEn: 'Zenith chronograph in the open case',
            so: 5
          }),
          cloudinaryVideo('video_4', '1789981735', {
            title: 'Breitling im Café',
            titleEn: 'Breitling at the café',
            alt: 'Cappuccino und Uhr am Handgelenk an einem Café-Tisch im Sonnenlicht',
            altEn: 'Cappuccino and watch on the wrist at a café table in sunlight',
            so: 0.7
          }),
          cloudinaryVideo('video_27', '1789982401', {
            title: 'Kirchhofer x Hublot Special Edition',
            titleEn: 'Kirchhofer x Hublot Special Edition',
            handle: '@kirchhofer_official',
            alt: 'Hublot Classic Fusion in eisblau, in der Hublot-Schale',
            altEn: 'Hublot Classic Fusion in ice blue, in the Hublot bowl',
            so: 2.4
          }),
          cloudinaryVideo('video_17', '1789981738', {
            title: 'TAG Heuer Unboxing',
            titleEn: 'TAG Heuer unboxing',
            alt: 'TAG-Heuer-Uhren auf einem Tablett neben einem aufgeschlagenen Magazin',
            altEn: 'TAG Heuer watches on a tray beside an open magazine',
            so: 5
          }),
          cloudinaryVideo('video_9', '1789981736', {
            title: 'Hublot & Zenith Event',
            titleEn: 'Hublot & Zenith event',
            alt: 'Dom-Pérignon-Flaschen im Eiswürfelkübel',
            altEn: 'Dom Pérignon bottles in an ice bucket',
            so: 5
          }),
          cloudinaryVideo('video_25', '1789981744', {
            title: 'Manufakturbesuch Breitling',
            titleEn: 'Manufacture visit Breitling',
            alt: 'Breitling-Chronograph am Handgelenk neben einer mintgrünen Karte',
            altEn: 'Breitling chronograph on the wrist beside a mint-green card',
            so: 3.6
          })
        ]
      }
    };

    const titleNode = reelFeed.querySelector('#reel-feed-title');
    const closeButton = reelFeed.querySelector('.reel-feed__close');
    const reelPanel = reelFeed.querySelector('[data-reel-panel]');
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
    let reelObserver;
    let openFeedId = '';

    const createMutedVideo = (src, poster, label) => {
      const video = document.createElement('video');
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = 'none';
      video.setAttribute('muted', '');
      video.setAttribute('playsinline', '');
      video.setAttribute('webkit-playsinline', '');
      if (label) video.setAttribute('aria-label', label);
      if (poster) video.poster = poster;
      const source = document.createElement('source');
      source.src = src;
      source.type = 'video/mp4';
      video.append(source);
      video.addEventListener('error', () => video.remove());
      return video;
    };

    const playMuted = (video) => {
      if (!video) return;
      video.muted = true;
      video.defaultMuted = true;
      video.setAttribute('muted', '');
      if (video.preload === 'none') video.preload = 'auto';
      const attempt = video.play();
      if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {});
    };

    const stopMuted = (video) => {
      if (!video) return;
      video.pause();
      try { video.currentTime = 0; } catch (_) {}
    };

    const setReelPlaying = (card, video, playing) => {
      if (!card) return;
      card.classList.toggle('is-playing', Boolean(playing));
      if (playing) playMuted(video);
      else stopMuted(video);
    };

    const bindHoverPlayback = (host, video) => {
      if (!video || !canHover.matches) return;
      host.addEventListener('mouseenter', () => setReelPlaying(host, video, true));
      host.addEventListener('mouseleave', () => setReelPlaying(host, video, false));
    };

    const stopReels = () => {
      reelGrid.querySelectorAll('.reel-card').forEach((card) => {
        card.classList.remove('is-playing');
        stopMuted(card.querySelector('video'));
      });
    };

    const player = reelFeed.querySelector('[data-reel-player]');
    const playerStage = player.querySelector('[data-reel-stage]');
    const playerPrev = player.querySelector('[data-reel-prev]');
    const playerNext = player.querySelector('[data-reel-next]');
    let playerIndex = 0;

    const openReelPlayer = (index) => {
      const feed = reelFeeds[openFeedId];
      const item = feed?.items[index];
      if (!item) return;
      playerIndex = index;
      stopReels();
      const video = document.createElement('video');
      video.src = item.src;
      video.poster = item.poster;
      video.controls = true;
      video.loop = true;
      video.playsInline = true;
      video.setAttribute('aria-label', reelText(item, 'alt') || reelText(item, 'title'));
      playerStage.querySelector('video')?.pause();
      playerStage.replaceChildren(video);
      player.querySelector('[data-reel-player-title]').textContent = reelText(item, 'title');
      player.querySelector('[data-reel-player-handle]').textContent = `${item.handle || feed.handle} · ${index + 1} / ${feed.items.length}`;
      playerPrev.disabled = index === 0;
      playerNext.disabled = index === feed.items.length - 1;
      const wasHidden = player.hidden;
      player.hidden = false;
      reelPanel.inert = true;
      if (wasHidden) player.querySelector('[data-reel-player-close]').focus();
      video.play()?.catch(() => {});
    };

    const closeReelPlayer = () => {
      if (player.hidden) return;
      playerStage.querySelector('video')?.pause();
      playerStage.replaceChildren();
      player.hidden = true;
      reelPanel.inert = false;
      reelGrid.querySelectorAll('.reel-card__open')[playerIndex]?.focus();
    };

    playerPrev.addEventListener('click', () => openReelPlayer(playerIndex - 1));
    playerNext.addEventListener('click', () => openReelPlayer(playerIndex + 1));
    player.querySelector('[data-reel-player-close]').addEventListener('click', closeReelPlayer);
    player.addEventListener('click', (event) => { if (event.target === player) closeReelPlayer(); });

    const closeReelFeed = () => {
      closeReelPlayer();
      reelFeed.classList.remove('is-open');
      reelFeed.setAttribute('aria-hidden', 'true');
      if (document.body.classList.contains('is-reel-feed-open')) unlockScroll();
      document.body.classList.remove('is-reel-feed-open');
      stopReels();
      reelObserver?.disconnect();
      openFeedId = '';
    };

    const renderReelFeed = (feedId) => {
      const feed = reelFeeds[feedId];
      if (!feed) return;
      if (titleNode) titleNode.textContent = feed.title;
      reelGrid.replaceChildren();

      feed.items.forEach((item, index) => {
        const card = document.createElement('article');
        card.className = 'reel-card';
        const media = document.createElement('div');
        media.className = 'reel-card__media';
        const still = item.poster;
        const poster = document.createElement('img');
        poster.src = still;
        poster.alt = reelText(item, 'alt') || reelText(item, 'title') || feed.title;
        poster.loading = 'lazy';
        media.append(poster);

        if (item.src) {
          const video = createMutedVideo(item.src, still, reelText(item, 'alt') || reelText(item, 'title'));
          media.append(video);
          bindHoverPlayback(card, video);
        }

        const title = reelText(item, 'title');
        const caption = document.createElement('span');
        caption.className = 'reel-card__title';
        caption.textContent = title;
        const open = document.createElement('button');
        open.type = 'button';
        open.className = 'reel-card__open';
        open.setAttribute('aria-label', `${title} ${t('reels.play')}`);
        open.addEventListener('click', () => openReelPlayer(index));
        card.append(media, caption, open);
        reelGrid.append(card);
      });
    };

    const openReelFeed = (feedId) => {
      openFeedId = feedId;
      renderReelFeed(feedId);
      const scroller = reelPanel || reelFeed;
      scroller.scrollTop = 0;
      reelFeed.classList.add('is-open');
      reelFeed.setAttribute('aria-hidden', 'false');
      if (!document.body.classList.contains('is-reel-feed-open')) lockScroll();
      document.body.classList.add('is-reel-feed-open');
      closeButton?.focus();
      reelObserver?.disconnect();

      if (canHover.matches) return;

      reelObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const card = entry.target;
          const video = card.querySelector('video');
          setReelPlaying(card, video, player.hidden && entry.isIntersecting && entry.intersectionRatio >= 0.28);
        });
      }, { root: scroller, threshold: [0, 0.28, 0.5, 0.75] });
      reelGrid.querySelectorAll('.reel-card').forEach((card) => reelObserver.observe(card));
    };

    document.querySelectorAll('[data-reel-feed]').forEach((trigger) => {
      const feed = reelFeeds[trigger.getAttribute('data-reel-feed')];
      const preview = feed?.items?.[0];
      if (preview?.src) {
        const video = createMutedVideo(preview.src, preview.poster, reelText(preview, 'alt') || reelText(preview, 'title'));
        trigger.append(video);
        bindHoverPlayback(trigger, video);
      }
      trigger.addEventListener('click', (event) => {
        event.preventDefault();
        openReelFeed(trigger.getAttribute('data-reel-feed'));
      });
    });

    reelFeed.querySelectorAll('[data-reel-close]').forEach((el) => {
      el.addEventListener('click', closeReelFeed);
    });
    document.addEventListener('keydown', (event) => {
      if (!reelFeed.classList.contains('is-open')) return;
      if (event.key === 'Escape') {
        if (player.hidden) closeReelFeed();
        else closeReelPlayer();
      } else if (!player.hidden && event.target.tagName !== 'VIDEO') {
        if (event.key === 'ArrowLeft') openReelPlayer(playerIndex - 1);
        if (event.key === 'ArrowRight') openReelPlayer(playerIndex + 1);
      }
    });
    document.addEventListener('site:lang', () => {
      document.querySelectorAll('[data-reel-feed]').forEach((trigger) => {
        const preview = reelFeeds[trigger.getAttribute('data-reel-feed')]?.items?.[0];
        const video = trigger.querySelector('video');
        if (preview && video) video.setAttribute('aria-label', reelText(preview, 'alt') || reelText(preview, 'title'));
      });
      if (openFeedId && reelFeed.classList.contains('is-open')) renderReelFeed(openFeedId);
    });
  }

  const canHoverPreview = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 701px)').matches;
  document.querySelectorAll('.home-work__media video, .project-card__media video').forEach((video) => {
    const media = video.closest('.home-work__media, .project-card__media');
    if (!media || reduceMotion || !canHoverPreview) return;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    media.addEventListener('mouseenter', () => {
      const attempt = video.play();
      if (attempt) attempt.catch(() => {});
    });
    media.addEventListener('mouseleave', () => {
      video.pause();
      try { video.currentTime = 0; } catch (_) {}
    });
  });

  if (canHoverPreview) {
    const cursor = document.createElement('div');
    cursor.className = 'cursor';
    cursor.setAttribute('aria-hidden', 'true');
    const cursorLabel = document.createElement('span');
    cursor.append(cursorLabel);
    document.body.append(cursor);
    const targetSelector = '.home-work__media, .project-card__media';
    let tx = -100;
    let ty = -100;
    let cx = -100;
    let cy = -100;
    let activeTarget = null;
    let cursorFrame = 0;

    const labelFor = (el) => {
      if (el.closest('.home-work')) return t('works.view');
      const title = el.closest('.home-work, .project-card')?.querySelector('h3')?.textContent.trim();
      return title || '';
    };

    const tickCursor = () => {
      cx += (tx - cx) * 0.25;
      cy += (ty - cy) * 0.25;
      cursor.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%)`;
      const settled = Math.abs(tx - cx) < 0.3 && Math.abs(ty - cy) < 0.3;
      cursorFrame = settled ? 0 : window.requestAnimationFrame(tickCursor);
    };
    const wakeCursor = () => { if (!cursorFrame) cursorFrame = window.requestAnimationFrame(tickCursor); };

    const setTarget = (target) => {
      if (target === activeTarget) return;
      activeTarget = target;
      if (target) cursorLabel.textContent = labelFor(target);
      cursor.classList.toggle('is-active', Boolean(target));
      wakeCursor();
    };

    const updateTarget = (clientX, clientY, node) => {
      const insideOverlay = node?.closest?.('.lightbox, .reel-feed');
      setTarget(insideOverlay ? null : (node?.closest?.(targetSelector) || null));
      tx = clientX;
      ty = clientY;
      wakeCursor();
    };
    document.addEventListener('mousemove', (event) => {
      if (!document.documentElement.classList.contains('has-custom-cursor')) {
        cx = event.clientX;
        cy = event.clientY;
        document.documentElement.classList.add('has-custom-cursor');
        cursor.classList.add('is-visible');
      }
      updateTarget(event.clientX, event.clientY, event.target);
    }, { passive: true });
    const recheckTarget = () => {
      if (!activeTarget) return;
      updateTarget(tx, ty, document.elementFromPoint(tx, ty));
    };
    window.addEventListener('scroll', recheckTarget, { passive: true, capture: true });
    document.addEventListener('wheel', recheckTarget, { passive: true });
    document.documentElement.addEventListener('mouseleave', () => { setTarget(null); cursor.classList.remove('is-visible'); document.documentElement.classList.remove('has-custom-cursor'); });
  }

  if (canHoverPreview && !reduceMotion) {
    document.querySelectorAll('.filter-button, .text-link').forEach((el) => {
      el.classList.add('is-magnetic');
      el.addEventListener('mousemove', (event) => {
        const rect = el.getBoundingClientRect();
        const dx = (event.clientX - (rect.left + rect.width / 2)) / rect.width;
        const dy = (event.clientY - (rect.top + rect.height / 2)) / rect.height;
        el.classList.add('is-pulling');
        el.style.translate = `${(dx * 14).toFixed(1)}px ${(dy * 10).toFixed(1)}px`;
      });
      el.addEventListener('mouseleave', () => {
        el.classList.remove('is-pulling');
        el.style.translate = '';
      });
    });
  }

  const depthImages = [...document.querySelectorAll('.project-card__media img, .home-work__media img')];

  let scrollQueued = false;
  const updateScrollEffects = () => {
    scrollQueued = false;
    if (!reduceMotion) {
      depthImages.forEach((img) => {
        const box = img.parentElement.getBoundingClientRect();
        if (box.bottom < -80 || box.top > window.innerHeight + 80 || !box.height) return;
        const p = ((box.top + box.height / 2) - window.innerHeight / 2) / (window.innerHeight / 2 + box.height / 2);
        img.style.setProperty('--py', `${(Math.max(-1, Math.min(1, p)) * box.height * 0.045).toFixed(1)}px`);
      });
    }
  };
  const queueScrollEffects = () => {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(updateScrollEffects);
  };
  window.addEventListener('scroll', queueScrollEffects, { passive: true });
  window.addEventListener('resize', queueScrollEffects);
  updateScrollEffects();
  const worksGrid = document.querySelector('[data-works-rail]') || document.querySelector('.home-works__grid');
  if (worksGrid) {
    const dialCount = document.querySelector('[data-works-count]');
    const getWorkCards = () => [...worksGrid.querySelectorAll('.home-work')].filter((card) => card.offsetParent !== null);
    let workCards = getWorkCards();
    let activeWork = null;
    let activeIndex = 0;
    let focusFrame = 0;

    const prevArrow = document.querySelector('[data-works-prev]');
    const nextArrow = document.querySelector('[data-works-next]');
    const updateArrowState = (index = activeIndex) => {
      const total = workCards.length;
      if (prevArrow) prevArrow.disabled = index <= 0;
      if (nextArrow) nextArrow.disabled = index >= total - 1 || total <= 1;
    };
    let pendingIndex = null;
    let pendingTimer = 0;
    const stepWork = (direction) => goToWork((pendingIndex ?? activeIndex) + direction);
    const goToWork = (index) => {
      workCards = getWorkCards();
      const target = workCards[index];
      if (!target || window.innerWidth <= 700) return;
      pendingIndex = index;
      window.clearTimeout(pendingTimer);
      pendingTimer = window.setTimeout(() => { pendingIndex = null; updateActiveWork(); }, 900);
      centerCard(target, 'smooth');
      setActiveWork(target, index);
    };

    const setActiveWork = (card, index = 0) => {
      if (!card) return;
      const changed = card !== activeWork;
      activeWork = card;
      activeIndex = index;
      if (changed) workCards.forEach((item) => item.classList.toggle('is-active', item === card));
      if (dialCount) {
        const total = String(workCards.length).padStart(2, '0');
        const current = String(index + 1).padStart(2, '0');
        dialCount.textContent = `${current} / ${total}`;
      }
      updateArrowState(index);
    };

    const getFocusState = () => {
      workCards = getWorkCards();
      if (!workCards.length) return null;
      const viewStart = worksGrid.scrollLeft + (Number.parseFloat(getComputedStyle(worksGrid).paddingLeft) || 0);
      let best = workCards[0];
      let bestIndex = 0;
      let bestSigned = Infinity;
      workCards.forEach((card, index) => {
        const signed = card.offsetLeft - viewStart;
        const range = Math.max(card.offsetWidth * 0.95, 1);
        const focus = Math.max(0, Math.min(1, 1 - (Math.abs(signed) / range)));
        card.style.setProperty('--focus', focus.toFixed(3));
        if (Math.abs(signed) < Math.abs(bestSigned)) {
          bestSigned = signed;
          best = card;
          bestIndex = index;
        }
      });
      return { best, bestIndex };
    };

    const updateActiveWork = () => {
      const state = getFocusState();
      if (!state) return;
      if (pendingIndex === null) setActiveWork(state.best, state.bestIndex);
    };

    const queueFocusUpdate = () => {
      if (focusFrame) return;
      focusFrame = window.requestAnimationFrame(() => {
        focusFrame = 0;
        updateActiveWork();
      });
    };

    const centerCard = (card, behavior = 'auto') => {
      if (!card) return;
      const left = card.offsetLeft - (Number.parseFloat(getComputedStyle(worksGrid).paddingLeft) || 0);
      if (Math.abs(left - worksGrid.scrollLeft) < 1) return;
      worksGrid.scrollTo({ left, behavior });
    };
    const snapToNearest = () => {
      const state = getFocusState();
      if (!state || window.innerWidth <= 700) return;
      centerCard(state.best, 'smooth');
    };

    worksGrid.addEventListener('scroll', queueFocusUpdate, { passive: true });
    worksGrid.addEventListener('scrollend', () => {
      window.clearTimeout(pendingTimer);
      pendingIndex = null;
      updateActiveWork();
    });

    let wheelLocked = false;
    let wheelQuiet = 0;
    let wheelTravel = 0;
    worksGrid.addEventListener('wheel', (event) => {
      if (window.innerWidth <= 700) return;
      if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      const direction = Math.sign(event.deltaY);
      const current = pendingIndex ?? activeIndex;
      const atEdge = (direction < 0 && current <= 0) || (direction > 0 && current >= workCards.length - 1);
      if (atEdge && !wheelLocked) return;
      event.preventDefault();
      window.clearTimeout(wheelQuiet);
      wheelQuiet = window.setTimeout(() => { wheelLocked = false; wheelTravel = 0; }, 180);
      if (wheelLocked) return;
      wheelTravel += event.deltaY;
      if (Math.abs(wheelTravel) < 24) return;
      wheelLocked = true;
      stepWork(direction);
    }, { passive: false });
    window.addEventListener('resize', () => {
      queueFocusUpdate();
      const state = getFocusState();
      if (state?.best) centerCard(state.best, 'auto');
    });
    updateActiveWork();
    requestAnimationFrame(() => {
      const first = getWorkCards()[0];
      if (first) {
        centerCard(first, 'auto');
        updateActiveWork();
      }
    });
    prevArrow?.addEventListener('click', () => stepWork(-1));
    nextArrow?.addEventListener('click', () => stepWork(1));

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && worksGrid.animate) {
      workCards.forEach((card) => { card.style.opacity = '0'; });
      const playWorksIntro = () => {
        const ease = 'cubic-bezier(.16, 1, .3, 1)';
        workCards.forEach((card, i) => {
          card.classList.add('is-visible');
          const delay = i * 150;
          const media = card.querySelector('.home-work__media');
          const image = media?.querySelector('img');
          const meta = card.querySelector('.home-work__meta');
          const runs = [
            card.animate([{ transform: 'translateY(9rem)' }, { transform: 'none' }], { delay, duration: 1600, easing: ease, fill: 'both' }),
            media?.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0)' }], { delay, duration: 1500, easing: ease, fill: 'both' }),
            image?.animate([{ transform: 'scale(1.4)' }, { transform: 'scale(1)' }], { delay, duration: 1900, easing: ease, fill: 'both' }),
            meta?.animate([{ opacity: 0 }, { opacity: 1 }], { delay: delay + 800, duration: 800, easing: 'ease-out', fill: 'both' })
          ].filter(Boolean);
          card.style.opacity = '';
          Promise.all(runs.map((run) => run.finished)).then(() => {
            runs.forEach((run) => run.cancel());
            if (media) {
              media.style.clipPath = '';
              media.style.webkitClipPath = '';
            }
            if (image) image.style.transform = '';
            if (i === 0) updateActiveWork();
          }).catch(() => {});
        });
      };
      const worksObserver = new IntersectionObserver((entries, observer) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        playWorksIntro();
      }, { threshold: 0.3 });
      worksObserver.observe(worksGrid);
    }

    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let startX = 0;
      let startScroll = 0;
      let dragged = false;
      let pressed = false;
      worksGrid.addEventListener('pointerdown', (event) => {
        if (event.button !== 0 || window.innerWidth <= 700) return;
        pressed = true;
        dragged = false;
        startX = event.clientX;
        startScroll = worksGrid.scrollLeft;
      });
      window.addEventListener('pointermove', (event) => {
        if (!pressed) return;
        const delta = event.clientX - startX;
        if (!dragged && Math.abs(delta) > 6) {
          dragged = true;
          worksGrid.classList.add('is-dragging');
        }
        if (dragged) {
          worksGrid.scrollLeft = startScroll - delta;
          queueFocusUpdate();
        }
      });
      window.addEventListener('pointerup', () => {
        if (!pressed) return;
        pressed = false;
        if (!dragged) {
          worksGrid.classList.remove('is-dragging');
          updateActiveWork();
          return;
        }
        let released = false;
        const release = () => {
          if (released) return;
          released = true;
          worksGrid.classList.remove('is-dragging');
        };
        worksGrid.addEventListener('scrollend', release, { once: true });
        window.setTimeout(release, 700);
        snapToNearest();
      });
      worksGrid.addEventListener('click', (event) => {
        if (dragged) { event.preventDefault(); dragged = false; }
      }, true);
      worksGrid.addEventListener('dragstart', (event) => event.preventDefault());
    }
  }
});
