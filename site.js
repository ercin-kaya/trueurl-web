(function () {
  var STORAGE_KEY = 'trueurl_site_lang';
  var currentLang = 'tr';
  var currentPlatform = 'android';
  var lightboxIndex = 0;

  var SCREENSHOT_GALLERY = {
    android: {
      tr: [
        {
          src: 'screenshots/android-tr-1-scanner.png',
          title: '1. Ana Tarayıcı & Risk Skoru',
          desc: 'SMS / WhatsApp metninden linki otomatik ayıklar, 0–100 risk puanını ve ana bulgu özetini kutu içinde gösterir.',
        },
        {
          src: 'screenshots/android-tr-2-findings.png',
          title: '2. Tespit Edilen Bulgular',
          desc: 'Marka taklidi, alt alan adı tuzağı, oltalama anahtar kelimeleri ve riskli uzantıları kartlar halinde açıklar.',
        },
        {
          src: 'screenshots/android-tr-3-breakdown.png',
          title: '3. Yapısal Çözümleme & WHOIS / SSL',
          desc: 'Protokol, ana alan adı, uzantı/bölge bilgisi ve tek dokunuşlu harici WHOIS, SSL (crt.sh) & VirusTotal sorguları.',
        },
        {
          src: 'screenshots/android-tr-4-history.png',
          title: '4. Cihaz İçi Tarama Geçmişi',
          desc: 'Tüm taramalar yalnızca cihazda saklanır ve sağ üstteki butonla tek dokunuşla kalıcı olarak temizlenir.',
        },
        {
          src: 'screenshots/android-tr-5-settings.png',
          title: '5. Gizlilik & Android Link Kalkanı',
          desc: 'Otomatik pano algılama, yüksek riskte ek onay ve tercih edilen harici tarayıcı (Chrome, Firefox, Brave, Edge, Samsung).',
        },
      ],
      en: [
        {
          src: 'screenshots/android-en-1-scanner.png',
          title: '1. Scanner & Risk Score (Dark Theme)',
          desc: 'Extracts links from full SMS / WhatsApp messages and displays the 0–100 risk score and verdict immediately.',
        },
        {
          src: 'screenshots/android-en-2-findings.png',
          title: '2. Detailed Threat Findings',
          desc: 'Explains brand impersonation, embedded fake domains, excessive subdomains, phishing keywords, and risky TLDs.',
        },
        {
          src: 'screenshots/android-en-3-guard.png',
          title: '3. Real-Time Link Guard & Language',
          desc: 'Android Default Browser bridge, Share-to-TrueURL setup, one-tap Link Guard demo, and TR/EN theme preferences.',
        },
        {
          src: 'screenshots/android-en-4-history.png',
          title: '4. On-Device Scan History',
          desc: 'All scans stay strictly on your phone with instant detail view and one-tap permanent clear.',
        },
        {
          src: 'screenshots/android-en-5-settings.png',
          title: '5. Privacy Guarantee & Browser Handoff',
          desc: 'Zero network calls, zero tracking, and direct external browser handoff without looping back.',
        },
      ],
    },
    ios: {
      tr: [
        {
          src: 'screenshots/ios-tr-1-scanner.png',
          title: '1. Tarayıcı & Otomatik Pano Algılama',
          desc: 'Panoda yeni bir link algılandığında üstte tek dokunuşla "Hemen Analiz Et" şeridi görünür.',
        },
        {
          src: 'screenshots/ios-tr-2-guard.png',
          title: '2. TrueURL Link Kalkanı (100/100)',
          desc: 'Siteye bağlanmadan önce 0–100 risk skorunu ve "Güvenle İptal Et / Kapat" koruma ekranını sunar.',
        },
        {
          src: 'screenshots/ios-tr-3-history.png',
          title: '3. Cihaz İçi Tarama Geçmişi',
          desc: 'Son taramalar cihaz belleğinde listelenir; tek dokunuşla detayları açılabilir veya silinebilir.',
        },
        {
          src: 'screenshots/ios-tr-4-settings.png',
          title: '4. Gizlilik & iOS Kestirmeler (Shortcuts)',
          desc: 'iOS\'a özel otomatik pano algılama ve Kestirmeler (trueurl://guard?url=) hızlı tarama rehberi.',
        },
      ],
      en: [
        {
          src: 'screenshots/ios-en-1-scanner.png',
          title: '1. Scanner & Auto Clipboard Banner',
          desc: 'Automatically detects newly copied links when you switch back to TrueURL for one-tap analysis.',
        },
        {
          src: 'screenshots/ios-en-2-breakdown.png',
          title: '2. Findings & URL Structural Breakdown',
          desc: 'Shows risk verdict, shortened link warning, protocol encryption, TLD type, script profile, and Copy Domain.',
        },
        {
          src: 'screenshots/ios-en-3-history.png',
          title: '3. Local Scan History',
          desc: 'Recent checks stored strictly on-device with risk score pills and one-tap Clear History.',
        },
        {
          src: 'screenshots/ios-en-4-settings.png',
          title: '4. Privacy & iOS Shortcuts Guide',
          desc: '100% offline privacy guarantee, clipboard detection toggle, and Apple Shortcuts deep-link support.',
        },
      ],
    },
  };

  function detectInitialLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'tr' || saved === 'en') {
        return saved;
      }
    } catch (e) {
      // Ignore storage restrictions
    }
    var browserLang = (navigator.language || 'en').toLowerCase();
    return browserLang.indexOf('tr') === 0 ? 'tr' : 'en';
  }

  function getActiveList() {
    var byPlatform = SCREENSHOT_GALLERY[currentPlatform] || SCREENSHOT_GALLERY.android;
    return byPlatform[currentLang] || byPlatform.tr;
  }

  function renderGallery() {
    var grid = document.getElementById('screenshots-grid');
    if (!grid) return;

    var items = getActiveList();
    var zoomLabel = currentLang === 'tr' ? 'HD Büyüt' : 'Zoom HD';

    grid.innerHTML = '';
    items.forEach(function (item, idx) {
      var card = document.createElement('div');
      card.className = 'phone-card';

      var frame = document.createElement('div');
      frame.className = 'phone-frame ' + currentPlatform;
      frame.setAttribute('role', 'button');
      frame.setAttribute('tabindex', '0');
      frame.setAttribute('aria-label', item.title);

      var screen = document.createElement('div');
      screen.className = 'phone-screen-real';

      var img = document.createElement('img');
      img.className = 'phone-screenshot-img';
      img.src = item.src;
      img.alt = item.title;
      img.loading = idx < 3 ? 'eager' : 'lazy';
      img.decoding = 'async';

      var hint = document.createElement('span');
      hint.className = 'zoom-hint';
      hint.textContent = zoomLabel;

      screen.appendChild(img);
      screen.appendChild(hint);
      frame.appendChild(screen);

      frame.addEventListener('click', function () {
        openLightbox(idx);
      });
      frame.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          openLightbox(idx);
        }
      });

      var caption = document.createElement('div');
      caption.className = 'phone-caption';

      var h4 = document.createElement('h4');
      h4.textContent = item.title;
      var p = document.createElement('p');
      p.textContent = item.desc;

      caption.appendChild(h4);
      caption.appendChild(p);

      card.appendChild(frame);
      card.appendChild(caption);
      grid.appendChild(card);
    });
  }

  function updateLightboxView() {
    var items = getActiveList();
    var item = items[lightboxIndex];
    if (!item) return;

    var img = document.getElementById('lightbox-img');
    var cap = document.getElementById('lightbox-caption');
    if (img) {
      img.src = item.src;
      img.alt = item.title;
    }
    if (cap) {
      cap.textContent = item.title + ' — ' + item.desc;
    }
  }

  function openLightbox(index) {
    var modal = document.getElementById('lightbox-modal');
    if (!modal) return;
    lightboxIndex = index;
    updateLightboxView();
    modal.classList.add('open');
  }

  function closeLightbox() {
    var modal = document.getElementById('lightbox-modal');
    if (modal) {
      modal.classList.remove('open');
    }
  }

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);

    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-set-lang') === lang);
    });

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // Ignore storage restrictions
    }

    renderGallery();
  }

  function setPlatform(platform) {
    currentPlatform = platform;
    document.querySelectorAll('[data-platform-tab]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-platform-tab') === platform);
    });

    document.querySelectorAll('[data-platform-only="android"]').forEach(function (el) {
      el.style.display = platform === 'android' ? '' : 'none';
    });
    document.querySelectorAll('[data-platform-only="ios"]').forEach(function (el) {
      el.style.display = platform === 'ios' ? '' : 'none';
    });

    renderGallery();
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-set-lang'));
      });
    });

    document.querySelectorAll('[data-platform-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setPlatform(btn.getAttribute('data-platform-tab'));
      });
    });

    var modal = document.getElementById('lightbox-modal');
    var prevBtn = document.getElementById('lightbox-prev');
    var nextBtn = document.getElementById('lightbox-next');
    var closeBtn = document.getElementById('lightbox-close');

    if (prevBtn) {
      prevBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var len = getActiveList().length;
        lightboxIndex = (lightboxIndex - 1 + len) % len;
        updateLightboxView();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var len = getActiveList().length;
        lightboxIndex = (lightboxIndex + 1) % len;
        updateLightboxView();
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        closeLightbox();
      });
    }
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) {
          closeLightbox();
        }
      });
    }

    document.addEventListener('keydown', function (e) {
      if (!modal || !modal.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') {
        var len = getActiveList().length;
        lightboxIndex = (lightboxIndex + 1) % len;
        updateLightboxView();
      }
      if (e.key === 'ArrowLeft') {
        var len2 = getActiveList().length;
        lightboxIndex = (lightboxIndex - 1 + len2) % len2;
        updateLightboxView();
      }
    });

    applyLang(detectInitialLang());
    setPlatform('android');
  });
})();
