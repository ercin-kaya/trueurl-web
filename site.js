(function () {
  var STORAGE_KEY = 'trueurl_site_lang';
  var SUPPORTED = ['tr', 'en', 'de', 'es', 'ar'];
  var currentLang = 'tr';
  var currentPlatform = 'android';
  var lightboxIndex = 0;

  var UI_I18N = {
    tr: {
      'nav.home': 'Ana Sayfa',
      'nav.features': 'Özellikler',
      'nav.screens': 'Ekranlar',
      'nav.download': 'İndir',
      'nav.privacy': 'Gizlilik',
      'nav.support': 'Destek',
      'nav.terms': 'Koşullar',
      'hero.pill': '%100 Çevrimdışı • Cihaz İçi Analiz • Sıfır Sunucu',
      'hero.titleBefore': 'Tıklamadan Önce ',
      'hero.titleHighlight': 'Gerçek Linki',
      'hero.titleAfter': ' Gör.',
      'hero.lead':
        'TrueURL; şüpheli bağlantıları veya içinde link geçen SMS / WhatsApp mesajlarının tamamını hiçbir sunucuya göndermeden, tamamen telefonunuzun içinde analiz eder ve 0–100 risk puanıyla oltalama (phishing) tuzaklarını saniyesinde ortaya çıkarır.',
      'hero.ctaDownload': 'Uygulamayı İndir',
      'hero.ctaScreens': 'Ekranları İncele',
      'hero.ctaPrivacy': 'Gizlilik Politikası',
      'hero.m1': 'Sunucuya Gönderilen Veri',
      'hero.m2Val': '8 Katman',
      'hero.m2': 'Çevrimdışı Tehdit Motoru',
      'hero.m3Val': '5 Dil',
      'hero.m3': 'TR • EN • DE • ES • AR & Reklamsız',
      'hero.cardSub': 'Çevrimdışı Link Analiz Motoru',
      'hero.scoreLbl': 'Risk Skoru',
      'hero.highRisk': 'Yüksek Risk',
      'hero.demoUrl': 'https://banka-guvenlik.com.giris.dogrulama.xyz/onay',
      'hero.verdictTitle': 'Yüksek Riskli Tehdit Tespit Edildi (5 bulgu)',
      'hero.verdictBody': 'Şüpheli Finansal Taklit • Alt alan adı içine gizlenmiş sahte domain & riskli uzantı',
      'feat.kicker': 'Gelişmiş Çevrimdışı Analiz Motoru',
      'feat.title': 'Oltalama Tuzaklarını Cihaz İçinde Yakalar',
      'feat.sub':
        'TrueURL kara listelere bağımlı kalmadan bağlantının teknik yapısını anlık olarak çözer ve en yeni dolandırıcılık girişimlerini bile sıfır internetle tespit eder.',
      'feat.f1t': 'Punycode & Homograph (IDN) Tespiti',
      'feat.f1b':
        'xn-- alan adlarını Unicode\'a çevirir; Latin harfleri arasına gizlenmiş Kiril veya Yunan harflerini kod noktasıyla birlikte gösterir.',
      'feat.f2t': '"@" İşareti Yanıltma Tuzağı',
      'feat.f2b':
        'marka.com@sahtehost.xyz yapısındaki yanıltıcı ön eki ayırır ve tarayıcının sizi gerçekte hangi sunucuya götüreceğini açıkça gösterir.',
      'feat.f3t': 'Gizli Yönlendirme & Base64 Çözücü',
      'feat.f3b':
        '?redirect=, ?url=, ?next= parametrelerinin içine URL-encoded veya Base64 ile gizlenmiş hedef bağlantıları cihaz içinde çözer.',
      'feat.f4t': 'Marka Taklidi & Aşırı Alt Alan Adı',
      'feat.f4b':
        'banka-guvenlik.com.giris.dogrulama.xyz gibi alt alan adı katmanlarını, benzer yazımları (typosquatting) ve bilinen resmi alan adlarını çevrimdışı karşılaştırır.',
      'feat.f5t': 'Ücretsiz Hosting, IP, Port & Entropi',
      'feat.f5b':
        'web.app / pages.dev / duckdns.org gibi ücretsiz hosting istismarını, doğrudan/gizlenmiş IP adreslerini, riskli portları ve URL Shannon entropisini yakalar.',
      'feat.f6t': 'QR Kamera, Link Kalkanı & WHOIS / SSL',
      'feat.f6b':
        'QR kodlarını tarayıcı açmadan önce çevrimdışı analiz eder, SMS/WhatsApp mesajlarından otomatik URL ayıklar, Android\'de tıklama öncesi Link Kalkanı ve tek dokunuşla WHOIS/SSL/VirusTotal erişimi sunar.',
      'guide.kicker': 'Tam Koruma Rehberi',
      'guide.title': 'Varsayılan Tarayıcı & QR Kalkanı Kurulumu',
      'guide.sub':
        'TrueURL\'yi varsayılan tarayıcınız yaparak veya alt menüdeki QR Kamera sekmesini kullanarak her bağlantıyı tarayıcı açılmadan önce saniyesinde denetleyin.',
      'guide.stepsLabel': '3 Adımda Kurulum',
      'guide.g1Badge': 'Android • Tıklama Öncesi Kalkan',
      'guide.g1Title': 'Varsayılan Tarayıcı Yapınca Neler Kazanırsınız?',
      'guide.g1b1': 'SMS, WhatsApp, Telegram ve E-posta\'da tıkladığınız her link tarayıcı açılmadan önce TrueURL\'den geçer.',
      'guide.g1b2': 'Risk 0–100 puanıyla anında gösterilir; güvenliyse seçtiğiniz Chrome/Brave/Firefox tarayıcısında açılır.',
      'guide.g1b3': 'Instagram/Facebook gibi uygulama içi tarayıcılarda ise Paylaş → TrueURL ile anında tarama yapabilirsiniz.',
      'guide.g1s1': 'Ayarlar → Uygulamalar → Varsayılan Uygulamalar → Tarayıcı bölümünden TrueURL\'yi seçin.',
      'guide.g1s2': 'TrueURL Ayarlar ekranından güvenli linklerin açılacağı favori tarayıcınızı (Chrome, Brave, Firefox) seçin.',
      'guide.g1s3': 'Hepsi bu kadar! Artık dışarıdan tıklanan her link önce çevrimdışı güvenlik kalkanından geçer.',
      'guide.g2Badge': 'Android & iOS • Anında Kontrol',
      'guide.g2Title': 'Güvenli QR Kamera & iOS Hızlı Koruma',
      'guide.g2b1': 'Restoran menüsü, otopark veya afişlerdeki QR kodlarını tarayıcıyı açmadan %100 çevrimdışı analiz eder.',
      'guide.g2b2': 'Sahte QR (quishing) bağlantısı tespit edildiğinde kırmızı yüksek risk ekranı ile sizi anında uyarır.',
      'guide.g2b3': 'iPhone\'da kopyaladığınız link/SMS için tek dokunuşluk Pano Tara şeridi ve Apple Kestirmeler desteği sunar.',
      'guide.g2s1': 'Alt menüdeki QR Kamera sekmesine dokunup kamera iznini verin ve QR kodu çerçeveye hizalayın.',
      'guide.g2s2': 'iOS\'ta şüpheli mesajı/linki kopyalayıp TrueURL\'yi açtığınızda üstteki Pano Tara şeridine dokunun.',
      'guide.g2s3': 'İsteğe bağlı olarak Apple Kestirmeler içinde trueurl://guard?url= ile tek dokunuşla tarama ekleyin.',
      'scr.kicker': 'Mobil Uygulama Arayüzü',
      'scr.title': 'Android & iOS Deneyimi',
      'scr.sub':
        'Mat Siyah, Siber Turuncu & Saf Beyaz özgün tasarım (varsayılan Açık Tema + Koyu Tema). Tam boy Ultra HD incelemek için herhangi bir ekrana tıklayın.',
      'scr.zoom': 'HD Büyüt',
      'lb.prev': '← Önceki',
      'lb.close': 'Kapat (ESC)',
      'lb.next': 'Sonraki →',
      'dl.kicker': 'Android & iOS İçin Hazır',
      'dl.title': 'TrueURL\'yi İndir',
      'dl.sub':
        'Temel sürüm her zaman %100 ücretsiz ve reklamsız. Mağaza onayları tamamlanır tamamlanmaz doğrudan indirebilirsiniz.',
      'dl.status': 'Kapalı Testte • Yakında',
      'dl.liveIos': 'Yayında • Hemen İndir',
      'dl.notePrefix': 'Destek ve erken test talepleri için:',
      'priv.kicker': 'Önce Gizlilik Mimarisi',
      'priv.title': 'Verileriniz Cihazınızdan Asla Dışarı Çıkmaz',
      'priv.body':
        'TrueURL herhangi bir bulut sunucusu, veritabanı, üyelik sistemi veya reklam takip SDK\'sı içermez. Analiz ettiğiniz özel SMS mesajları ve bağlantılar yalnızca telefonunuzda kalır.',
      'priv.cta': 'Gizlilik Politikasının Tamamını Oku',
      'priv.p1': 'Sıfır arka plan ağ isteği (fetch / axios yok)',
      'priv.p2': 'Hesap, kayıt, reklam veya takip çerezi yok',
      'priv.p3': 'Tarama geçmişi yalnızca cihazda saklanır & tek tıkla silinir',
      'foot.privacy': 'Gizlilik Politikası',
      'foot.support': 'Destek & SSS',
      'foot.terms': 'Kullanım Koşulları',
    },
    en: {
      'nav.home': 'Home',
      'nav.features': 'Features',
      'nav.screens': 'Screens',
      'nav.download': 'Download',
      'nav.privacy': 'Privacy',
      'nav.support': 'Support',
      'nav.terms': 'Terms',
      'hero.pill': '100% Offline • On-Device Analysis • Zero Servers',
      'hero.titleBefore': 'See the ',
      'hero.titleHighlight': 'Real Link',
      'hero.titleAfter': ' Before You Tap.',
      'hero.lead':
        'TrueURL inspects suspicious URLs and full SMS / WhatsApp messages completely inside your device without making a single network request — revealing phishing traps with a clear 0–100 risk score in milliseconds.',
      'hero.ctaDownload': 'Download App',
      'hero.ctaScreens': 'Explore Screens',
      'hero.ctaPrivacy': 'Privacy Policy',
      'hero.m1': 'Data Sent to Servers',
      'hero.m2Val': '8 Layers',
      'hero.m2': 'Offline Threat Engine',
      'hero.m3Val': '5 Languages',
      'hero.m3': 'TR • EN • DE • ES • AR & Ad-Free',
      'hero.cardSub': 'Offline Link Analysis Engine',
      'hero.scoreLbl': 'Risk Score',
      'hero.highRisk': 'High Risk',
      'hero.demoUrl': 'https://mybank-secure.com.login.verify-check.xyz/auth',
      'hero.verdictTitle': 'High-Risk Threat Signals Detected (5 findings)',
      'hero.verdictBody': 'Deceptive Banking Lure • Fake domain embedded in subdomain & high-risk TLD',
      'feat.kicker': 'Advanced Offline Analysis Engine',
      'feat.title': 'Catches Phishing Tricks Purely On-Device',
      'feat.sub':
        'Instead of relying on cloud blacklists, TrueURL dissects the technical structure of every URL locally — catching zero-day phishing lures with zero internet access.',
      'feat.f1t': 'Punycode & Homograph Detection',
      'feat.f1b':
        'Decodes xn-- domains to Unicode and highlights deceptive Cyrillic or Greek lookalike characters mixed with Latin letters down to exact codepoints.',
      'feat.f2t': '"@" Sign Authority Trap',
      'feat.f2b':
        'Exposes brand.com@evilhost.xyz credential traps by separating the deceptive prefix from the actual destination server your browser would open.',
      'feat.f3t': 'Hidden Redirect & Base64 Unwrapper',
      'feat.f3b':
        'Recursively decodes URL-encoded and Base64/Base64URL redirect targets hidden inside parameters like ?redirect=, ?url=, and ?next=.',
      'feat.f4t': 'Brand Impersonation & Subdomains',
      'feat.f4b':
        'Flags nested subdomains, fake domains embedded inside subdomains, typosquatting, and impersonation of major banking, government, and global brands.',
      'feat.f5t': 'Free Hosting, Raw IP, Port & Entropy',
      'feat.f5b':
        'Detects abused free hosting (web.app, pages.dev, duckdns.org), raw/obfuscated IPs, risky ports, and high-entropy auto-generated domains.',
      'feat.f6t': 'QR Camera, Link Guard & WHOIS / SSL',
      'feat.f6b':
        'Inspects QR codes offline before any browser loads, auto-extracts links from SMS/WhatsApp texts, offers Android pre-click Link Guard, and provides optional WHOIS/SSL/VirusTotal lookups.',
      'guide.kicker': 'Full Protection Guide',
      'guide.title': 'Default Browser & Safe QR Shield Setup',
      'guide.sub':
        'Set TrueURL as your default browser on Android or use the built-in QR Camera tab on Android & iOS to inspect every link before a browser ever opens it.',
      'guide.stepsLabel': '3-Step Setup',
      'guide.g1Badge': 'Android • Pre-Click Shield',
      'guide.g1Title': 'What You Gain as Default Browser',
      'guide.g1b1': 'Every link tapped in SMS, WhatsApp, Telegram, or Email passes through TrueURL before any browser loads.',
      'guide.g1b2': 'Instant 0–100 offline risk verdict; safe links open cleanly in your chosen Chrome, Brave, or Firefox browser.',
      'guide.g1b3': 'For in-app WebViews like Instagram or Facebook, simply use Share → TrueURL for instant inspection.',
      'guide.g1s1': 'Open Settings → Apps → Default Apps → Browser App and select TrueURL.',
      'guide.g1s2': 'Inside TrueURL Settings, pick your preferred real browser (Chrome, Brave, Firefox) for safe handoff.',
      'guide.g1s3': 'Done! External links now pass through your offline security shield before opening.',
      'guide.g2Badge': 'Android & iOS • Instant Inspection',
      'guide.g2Title': 'Safe QR Camera & iOS Quick Protection',
      'guide.g2b1': 'Scans restaurant, parking, and poster QR codes 100% offline before loading a single byte.',
      'guide.g2b2': 'Stops malicious quishing QR traps with a clear High-Risk breakdown before you tap open.',
      'guide.g2b3': 'On iPhone, combines QR Camera with one-tap Clipboard Scan Banner and Apple Shortcuts support.',
      'guide.g2s1': 'Tap the bottom QR Camera tab, grant camera access, and align any QR code inside the frame.',
      'guide.g2s2': 'On iOS, copy any suspicious SMS or link and open TrueURL to tap the instant Clipboard Banner.',
      'guide.g2s3': 'Optionally add trueurl://guard?url= to Apple Shortcuts for one-tap share-sheet checks.',
      'scr.kicker': 'Mobile App Interface',
      'scr.title': 'Android & iOS Experience',
      'scr.sub':
        'Signature Matte Black, Cyber Orange & Crisp White design (Light default + Dark mode). Click any screen to inspect in full Ultra HD.',
      'scr.zoom': 'Zoom HD',
      'lb.prev': '← Prev',
      'lb.close': 'Close (ESC)',
      'lb.next': 'Next →',
      'dl.kicker': 'Built for Android & iOS',
      'dl.title': 'Download TrueURL',
      'dl.sub':
        'Core protection is always 100% free and ad-free. Direct store links will go live below as soon as store review completes.',
      'dl.status': 'Closed Beta • Coming Soon',
      'dl.liveIos': 'Live Now • Download',
      'dl.notePrefix': 'For support or early beta inquiries:',
      'priv.kicker': 'Privacy-First Architecture',
      'priv.title': 'Your Data Never Leaves Your Device',
      'priv.body':
        'TrueURL uses no cloud backend, no database, no account login, and no ad or analytics trackers. Every SMS message and link stays strictly on your phone.',
      'priv.cta': 'Read Full Privacy Policy',
      'priv.p1': 'Zero background network calls (no fetch / axios)',
      'priv.p2': 'No accounts, ads, analytics, or tracking SDKs',
      'priv.p3': 'History stored locally only & wiped in one tap',
      'foot.privacy': 'Privacy Policy',
      'foot.support': 'Support & FAQ',
      'foot.terms': 'Terms of Use',
    },
    de: {
      'nav.home': 'Start',
      'nav.features': 'Funktionen',
      'nav.screens': 'Ansichten',
      'nav.download': 'Download',
      'nav.privacy': 'Datenschutz',
      'nav.support': 'Support',
      'nav.terms': 'Bedingungen',
      'hero.pill': '100% Offline • Lokale Analyse • Null Server',
      'hero.titleBefore': 'Sieh den ',
      'hero.titleHighlight': 'echten Link',
      'hero.titleAfter': ' vor dem Klick.',
      'hero.lead':
        'TrueURL analysiert verdächtige URLs sowie ganze SMS- und WhatsApp-Nachrichten komplett lokal auf deinem Smartphone ohne eine einzige Netzwerkanfrage — mit klarem 0–100 Risikowert in Millisekunden.',
      'hero.ctaDownload': 'App herunterladen',
      'hero.ctaScreens': 'Ansichten ansehen',
      'hero.ctaPrivacy': 'Datenschutz',
      'hero.m1': 'An Server gesendete Daten',
      'hero.m2Val': '8 Schichten',
      'hero.m2': 'Offline-Prüfmotor',
      'hero.m3Val': '5 Sprachen',
      'hero.m3': 'TR • EN • DE • ES • AR & Werbefrei',
      'hero.cardSub': 'Offline-Link-Analyse-Engine',
      'hero.scoreLbl': 'Risikowert',
      'hero.highRisk': 'Hohes Risiko',
      'hero.demoUrl': 'https://meinbank-sicher.de.login.pruefung.xyz/konto',
      'hero.verdictTitle': 'Hohe Gefahrensignale erkannt (5 Befunde)',
      'hero.verdictBody': 'Täuschende Banking-Falle • Gefälschte Domain in Subdomain eingebettet',
      'feat.kicker': 'Fortschrittliche Offline-Analyse',
      'feat.title': 'Erkennt Phishing-Tricks komplett lokal',
      'feat.sub':
        'Statt auf Cloud-Sperrlisten zu warten, zerlegt TrueURL die technische Struktur jeder URL direkt auf dem Gerät — auch bei brandneuen Angriffen ohne Internet.',
      'feat.f1t': 'Punycode- & Homograph-Erkennung',
      'feat.f1b':
        'Dekodiert xn---Domains in Unicode und markiert täuschende kyrillische oder griechische Zeichen im lateinischen Text mit exakten Codepoints.',
      'feat.f2t': '"@"-Zeichen-Falle',
      'feat.f2b':
        'Deckt brand.com@evilhost.xyz-Täuschungen auf und zeigt klar den tatsächlichen Zielserver an, den der Browser öffnen würde.',
      'feat.f3t': 'Versteckte Weiterleitungen & Base64',
      'feat.f3b':
        'Dekodiert URL-kodierte und Base64-versteckte Ziel-URLs in Parametern wie ?redirect=, ?url= und ?next= direkt offline.',
      'feat.f4t': 'Markenimitation & Subdomains',
      'feat.f4b':
        'Erkennt verschachtelte Subdomains, eingebettete Fake-Domains, Typosquatting sowie Nachahmungen großer Banken und Behörden.',
      'feat.f5t': 'Free-Hosting, IP, Port & Entropie',
      'feat.f5b':
        'Warnt vor missbrauchtem Free-Hosting (web.app, pages.dev, duckdns.org), direkten/verschleierten IPs, riskanten Ports und hoher URL-Entropie.',
      'feat.f6t': 'QR-Kamera, Link-Wächter & WHOIS / SSL',
      'feat.f6b':
        'Prüft QR-Codes offline vor dem Öffnen, extrahiert Links aus Nachrichten, schützt unter Android vor dem Klick und bietet optionale WHOIS-, SSL- und VirusTotal-Abfragen.',
      'guide.kicker': 'Vollständiger Schutz-Leitfaden',
      'guide.title': 'Standard-Browser & QR-Schutz einrichten',
      'guide.sub':
        'Lege TrueURL als Standard-Browser fest oder nutze den integrierten QR-Kamera-Tab, um jeden Link vor dem Laden im Browser zu prüfen.',
      'guide.stepsLabel': 'In 3 Schritten bereit',
      'guide.g1Badge': 'Android • Schutz vor dem Klick',
      'guide.g1Title': 'Vorteile als Standard-Browser',
      'guide.g1b1': 'Jeder Link aus SMS, WhatsApp, Telegram oder E-Mail wird vor dem Browserstart offline geprüft.',
      'guide.g1b2': 'Sofortiges 0–100 Risikourteil; sichere Links öffnen direkt in Chrome, Brave oder Firefox.',
      'guide.g1b3': 'In In-App-Browsern (Instagram/Facebook) genügt Teilen → TrueURL für den Sofort-Check.',
      'guide.g1s1': 'Einstellungen → Apps → Standard-Apps → Browser-App öffnen und TrueURL wählen.',
      'guide.g1s2': 'In den TrueURL-Einstellungen deinen bevorzugten Browser für sichere Links festlegen.',
      'guide.g1s3': 'Fertig! Externe Links durchlaufen ab sofort zuerst deinen Offline-Schutzschild.',
      'guide.g2Badge': 'Android & iOS • Sofort-Prüfung',
      'guide.g2Title': 'Sichere QR-Kamera & iOS-Schnellschutz',
      'guide.g2b1': 'Prüft QR-Codes auf Menüs, Parkautomaten oder Plakaten 100 % offline vor dem Seitenaufruf.',
      'guide.g2b2': 'Blockiert betrügerische Quishing-QR-Codes mit klarer Risiko-Warnung vor dem Öffnen.',
      'guide.g2b3': 'Auf dem iPhone ergänzt durch Ein-Tipp-Zwischenablage-Banner und Apple Kurzbefehle.',
      'guide.g2s1': 'Unten auf den Tab QR-Kamera tippen, Kamera erlauben und den QR-Code erfassen.',
      'guide.g2s2': 'Unter iOS den verdächtigen Text kopieren, TrueURL öffnen und das Banner oben antippen.',
      'guide.g2s3': 'Optional trueurl://guard?url= in Apple Kurzbefehle für Ein-Tipp-Prüfungen hinzufügen.',
      'scr.kicker': 'Mobile Benutzeroberfläche',
      'scr.title': 'Android & iOS Erlebnis',
      'scr.sub':
        'Eigenständiges Mattschwarz, Cyber-Orange & Reinweiß Design (Standard Hellmodus + Dunkelmodus). Klicke auf eine Ansicht für volle Ultra-HD-Größe.',
      'scr.zoom': 'HD Zoom',
      'lb.prev': '← Zurück',
      'lb.close': 'Schließen (ESC)',
      'lb.next': 'Weiter →',
      'dl.kicker': 'Bereit für Android & iOS',
      'dl.title': 'TrueURL herunterladen',
      'dl.sub':
        'Der Basisschutz bleibt immer 100 % kostenlos und werbefrei. Direkte Store-Links erscheinen hier direkt nach der Freigabe.',
      'dl.status': 'Geschlossene Beta • Bald',
      'dl.liveIos': 'Jetzt verfügbar',
      'dl.notePrefix': 'Für Support oder frühe Tests:',
      'priv.kicker': 'Datenschutz-Architektur',
      'priv.title': 'Deine Daten verlassen niemals dein Gerät',
      'priv.body':
        'TrueURL nutzt keine Cloud-Server, keine Datenbank, keine Anmeldung und keine Werbe- oder Analyse-Tracker. Jede Nachricht bleibt ausschließlich auf deinem Smartphone.',
      'priv.cta': 'Vollständige Datenschutzerklärung lesen',
      'priv.p1': 'Null Hintergrund-Netzwerkanfragen (kein fetch / axios)',
      'priv.p2': 'Keine Konten, Werbung, Analysen oder Tracker-SDKs',
      'priv.p3': 'Verlauf nur lokal gespeichert & mit einem Tipp löschbar',
      'foot.privacy': 'Datenschutz',
      'foot.support': 'Support & FAQ',
      'foot.terms': 'Nutzungsbedingungen',
    },
    es: {
      'nav.home': 'Inicio',
      'nav.features': 'Funciones',
      'nav.screens': 'Pantallas',
      'nav.download': 'Descargar',
      'nav.privacy': 'Privacidad',
      'nav.support': 'Soporte',
      'nav.terms': 'Términos',
      'hero.pill': '100% Offline • En tu dispositivo • Cero servidores',
      'hero.titleBefore': 'Ve el ',
      'hero.titleHighlight': 'enlace real',
      'hero.titleAfter': ' antes de tocar.',
      'hero.lead':
        'TrueURL analiza URLs sospechosas y mensajes completos de SMS / WhatsApp 100 % dentro de tu teléfono sin realizar ninguna solicitud de red, mostrando un puntaje de riesgo 0–100 al instante.',
      'hero.ctaDownload': 'Descargar app',
      'hero.ctaScreens': 'Ver pantallas',
      'hero.ctaPrivacy': 'Privacidad',
      'hero.m1': 'Datos enviados a servidores',
      'hero.m2Val': '8 Capas',
      'hero.m2': 'Motor offline de amenazas',
      'hero.m3Val': '5 Idiomas',
      'hero.m3': 'TR • EN • DE • ES • AR y sin anuncios',
      'hero.cardSub': 'Motor offline de análisis URL',
      'hero.scoreLbl': 'Nivel de riesgo',
      'hero.highRisk': 'Alto riesgo',
      'hero.demoUrl': 'https://mibanco-seguro.es.acceso.verificacion.xyz/login',
      'hero.verdictTitle': 'Señales de alto riesgo detectadas (5 hallazgos)',
      'hero.verdictBody': 'Señuelo bancario falso • Dominio engañoso oculto en subdominio',
      'feat.kicker': 'Motor avanzado sin conexión',
      'feat.title': 'Detecta trampas de phishing en tu teléfono',
      'feat.sub':
        'Sin depender de listas negras en la nube, TrueURL analiza la estructura técnica de cada URL localmente para frenar fraudes recién creados sin internet.',
      'feat.f1t': 'Detección Punycode y Homograph',
      'feat.f1b':
        'Decodifica dominios xn-- a Unicode y resalta caracteres cirílicos o griegos mezclados con letras latinas junto con sus códigos exactos.',
      'feat.f2t': 'Trampa de autoridad "@"',
      'feat.f2b':
        'Expone enlaces engañosos tipo marca.com@servidorfalso.xyz separando el prefijo falso del destino real al que iría el navegador.',
      'feat.f3t': 'Redirecciones ocultas y Base64',
      'feat.f3b':
        'Decodifica destinos ocultos en URL o Base64 dentro de parámetros como ?redirect=, ?url= y ?next= completamente sin conexión.',
      'feat.f4t': 'Suplantación de marca y subdominios',
      'feat.f4b':
        'Marca subdominios profundos, dominios falsos incrustados, typosquatting y suplantaciones de bancos y servicios conocidos.',
      'feat.f5t': 'Hosting gratuito, IP, puertos y entropía',
      'feat.f5b':
        'Detecta abuso de hosting gratuito (web.app, pages.dev, duckdns.org), IPs directas/ofuscadas, puertos riesgosos y alta entropía URL.',
      'feat.f6t': 'Cámara QR, Escudo y WHOIS / SSL',
      'feat.f6b':
        'Analiza códigos QR sin conexión antes de abrir el navegador, extrae enlaces de SMS/WhatsApp, ofrece Escudo pre-clic en Android y accesos a WHOIS/SSL/VirusTotal.',
      'guide.kicker': 'Guía de Protección Total',
      'guide.title': 'Navegador Predeterminado y Escudo QR',
      'guide.sub':
        'Configura TrueURL como navegador predeterminado en Android o usa la pestaña Cámara QR para revisar cada enlace antes de abrirlo.',
      'guide.stepsLabel': 'Configuración en 3 pasos',
      'guide.g1Badge': 'Android • Escudo Pre-Clic',
      'guide.g1Title': 'Qué ganas al usarlo como navegador predeterminado',
      'guide.g1b1': 'Cada enlace tocado en SMS, WhatsApp, Telegram o correo pasa por TrueURL antes de cargar.',
      'guide.g1b2': 'Puntaje offline 0–100 al instante; los enlaces seguros se abren en Chrome, Brave o Firefox.',
      'guide.g1b3': 'En navegadores internos (Instagram/Facebook), solo toca Compartir → TrueURL.',
      'guide.g1s1': 'Abre Ajustes → Aplicaciones → Aplicaciones predeterminadas → Navegador y elige TrueURL.',
      'guide.g1s2': 'En los Ajustes de TrueURL selecciona tu navegador real favorito para enlaces seguros.',
      'guide.g1s3': '¡Listo! Tus enlaces externos ahora pasan primero por el escudo offline.',
      'guide.g2Badge': 'Android e iOS • Control Instantáneo',
      'guide.g2Title': 'Cámara QR Segura y Protección Rápida iOS',
      'guide.g2b1': 'Escanea códigos QR de menús, aparcamientos o carteles 100 % offline sin abrir páginas.',
      'guide.g2b2': 'Frena estafas QR (quishing) con una alerta clara de Alto Riesgo antes de continuar.',
      'guide.g2b3': 'En iPhone se combina con el banner de portapapeles en un toque y Atajos de Apple.',
      'guide.g2s1': 'Toca la pestaña Cámara QR abajo, permite el acceso a la cámara y enfoca el código QR.',
      'guide.g2s2': 'En iOS copia el SMS o enlace, abre TrueURL y toca el banner superior de análisis.',
      'guide.g2s3': 'Opcionalmente agrega trueurl://guard?url= en Atajos de Apple para análisis en un toque.',
      'scr.kicker': 'Interfaz móvil',
      'scr.title': 'Experiencia Android e iOS',
      'scr.sub':
        'Diseño exclusivo Negro Mate, Naranja Cyber y Blanco Puro (Modo Claro por defecto + Oscuro). Toca cualquier pantalla para verla en Ultra HD.',
      'scr.zoom': 'Ampliar HD',
      'lb.prev': '← Anterior',
      'lb.close': 'Cerrar (ESC)',
      'lb.next': 'Siguiente →',
      'dl.kicker': 'Listo para Android e iOS',
      'dl.title': 'Descargar TrueURL',
      'dl.sub':
        'La protección principal siempre será 100 % gratuita y sin anuncios. Los enlaces oficiales se activarán aquí tras la aprobación.',
      'dl.status': 'Beta cerrada • Pronto',
      'dl.liveIos': 'Disponible ahora',
      'dl.notePrefix': 'Para soporte o pruebas anticipadas:',
      'priv.kicker': 'Arquitectura de privacidad primero',
      'priv.title': 'Tus datos nunca salen de tu dispositivo',
      'priv.body':
        'TrueURL no usa servidores en la nube, bases de datos, cuentas ni rastreadores publicitarios. Cada SMS y enlace permanece estrictamente en tu teléfono.',
      'priv.cta': 'Leer la política de privacidad completa',
      'priv.p1': 'Cero solicitudes de red en segundo plano (sin fetch / axios)',
      'priv.p2': 'Sin cuentas, anuncios, analíticas ni SDKs de rastreo',
      'priv.p3': 'Historial guardado solo localmente y borrable con un toque',
      'foot.privacy': 'Política de privacidad',
      'foot.support': 'Soporte y FAQ',
      'foot.terms': 'Términos de uso',
    },
    ar: {
      'nav.home': 'الرئيسية',
      'nav.features': 'المميزات',
      'nav.screens': 'الشاشات',
      'nav.download': 'تحميل',
      'nav.privacy': 'الخصوصية',
      'nav.support': 'الدعم',
      'nav.terms': 'الشروط',
      'hero.pill': '100% بدون إنترنت • تحليل داخل الجهاز • صفر خوادم',
      'hero.titleBefore': 'قبل أن تنقر، ',
      'hero.titleHighlight': 'اكشف الرابط الحقيقي',
      'hero.titleAfter': '.',
      'hero.lead':
        'يفحص TrueURL الروابط المشبوهة أو رسائل SMS وواتساب الكاملة داخل هاتفك بنسبة 100% بدون إنترنت أو خوادم، ويكشف فخاخ التصيد والاحتيال بدرجة خطورة واضحة من 0 إلى 100 خلال لحظات.',
      'hero.ctaDownload': 'حمّل التطبيق',
      'hero.ctaScreens': 'استعرض الشاشات',
      'hero.ctaPrivacy': 'سياسة الخصوصية',
      'hero.m1': 'بيانات تُرسل للخوادم',
      'hero.m2Val': '8 طبقات',
      'hero.m2': 'محرك كشف محلي',
      'hero.m3Val': '5 لغات',
      'hero.m3': 'AR • TR • EN • DE • ES بلا إعلانات',
      'hero.cardSub': 'محرك تحليل الروابط بدون إنترنت',
      'hero.scoreLbl': 'مستوى الخطورة',
      'hero.highRisk': 'خطورة عالية',
      'hero.demoUrl': 'https://mybank-secure.com.verify.login-check.xyz/auth',
      'hero.verdictTitle': 'تم رصد مؤشرات خطورة عالية (5 نتائج)',
      'hero.verdictBody': 'انتحال موقع مصرفي • نطاق مزيف مخفي داخل نطاق فرعي وامتداد عالي الخطورة',
      'feat.kicker': 'محرك تحليل متقدم بدون إنترنت',
      'feat.title': 'يكشف حيل التصيد داخل جهازك فوراً',
      'feat.sub':
        'بدلاً من الاعتماد على قوائم سحابية، يحلّل TrueURL البنية التقنية لكل رابط محلياً ليكشف أحدث محاولات الاحتيال حتى بدون اتصال بالإنترنت.',
      'feat.f1t': 'كشف Punycode والأحرف المتشابهة (IDN)',
      'feat.f1b':
        'يفك ترميز نطاقات xn-- ويكشف الأحرف السيريلية أو اليونانية المخادعة الممزوجة مع الحروف اللاتينية.',
      'feat.f2t': 'فخ التضليل برمز "@"',
      'feat.f2b':
        'يكشف حيل brand.com@evil.xyz ويفصل البادئة المضللة عن الخادم الحقيقي الذي سيفتحه المتصفح.',
      'feat.f3t': 'التحويلات المخفية وفك تشفير Base64',
      'feat.f3b':
        'يكشف الوجهات المخفية داخل معاملات ?redirect= و ?url= ويفك تشفير Base64 محلياً بدون إنترنت.',
      'feat.f4t': 'انتحال العلامات وتكديس النطاقات الفرعية',
      'feat.f4b':
        'يكشف التقليد الإملائي والنطاقات المزيفة المخبأة داخل نطاقات فرعية طويلة ويطابقها مع النطاقات الرسمية.',
      'feat.f5t': 'الاستضافة المجانية وعناوين IP والإنتروبيا',
      'feat.f5b':
        'يرصد استغلال web.app و pages.dev و duckdns.org وعناوين IP المباشرة والمنافذ الخطرة وإنتروبيا النطاق.',
      'feat.f6t': 'كاميرا QR، درع الروابط و WHOIS / SSL',
      'feat.f6b':
        'يفحص رموز QR محلياً قبل فتح المتصفح، ويستخرج الروابط من رسائل SMS وواتساب، ويوفر درع الروابط على Android واختصارات WHOIS و SSL و VirusTotal.',
      'guide.kicker': 'دليل الحماية الكاملة',
      'guide.title': 'إعداد المتصفح الافتراضي ودرع QR',
      'guide.sub':
        'اجعل TrueURL متصفحك الافتراضي على Android أو استخدم تبويب كاميرا QR لفحص كل رابط قبل فتحه في المتصفح.',
      'guide.stepsLabel': 'الإعداد في 3 خطوات',
      'guide.g1Badge': 'Android • درع قبل النقر',
      'guide.g1Title': 'ماذا تكسب عند تعيينه كمتصفح افتراضي؟',
      'guide.g1b1': 'كل رابط تنقره في SMS أو واتساب أو تيليجرام أو البريد يمر عبر TrueURL قبل تحميل أي صفحة.',
      'guide.g1b2': 'تقييم خطورة فوري 0–100 بدون إنترنت؛ والروابط الآمنة تُفتح في Chrome أو Brave أو Firefox.',
      'guide.g1b3': 'وفي متصفحات Instagram وFacebook الداخلية استخدم مشاركة ← TrueURL للفحص الفوري.',
      'guide.g1s1': 'افتح الإعدادات ← التطبيقات ← التطبيقات الافتراضية ← تطبيق المتصفح واختر TrueURL.',
      'guide.g1s2': 'من إعدادات TrueURL اختر متصفحك الحقيقي المفضل لفتح الروابط الآمنة.',
      'guide.g1s3': 'انتهى الإعداد! كل رابط خارجي سيمر الآن عبر درع الحماية المحلي أولاً.',
      'guide.g2Badge': 'Android و iOS • فحص فوري',
      'guide.g2Title': 'كاميرا QR الآمنة وحماية iOS السريعة',
      'guide.g2b1': 'تفحص رموز QR في المطاعم والمواقف والملصقات بنسبة 100% بدون إنترنت قبل فتح أي موقع.',
      'guide.g2b2': 'توقف فخاخ رموز QR المزيفة (Quishing) بتحذير خطورة واضح قبل المتابعة.',
      'guide.g2b3': 'على iPhone تتكامل مع شريط فحص الحافظة بلمسة واحدة واختصارات Apple Shortcuts.',
      'guide.g2s1': 'اضغط تبويب كاميرا QR بالأسفل، امنح إذن الكاميرا ووجّه الإطار نحو رمز QR.',
      'guide.g2s2': 'على iOS انسخ الرسالة أو الرابط وافتح TrueURL ثم اضغط شريط الحافظة العلوي.',
      'guide.g2s3': 'يمكنك أيضاً إضافة trueurl://guard?url= في Apple Shortcuts للفحص بلمسة واحدة.',
      'scr.kicker': 'واجهة التطبيق',
      'scr.title': 'تجربة Android و iOS',
      'scr.sub':
        'تصميم فاخر بالأسود المطفي والبرتقالي والأبيض النقي (المظهر الفاتح افتراضياً + الداكن). اضغط على أي شاشة لعرضها بدقة Ultra HD كاملة.',
      'scr.zoom': 'تكبير HD',
      'lb.prev': 'السابق →',
      'lb.close': 'إغلاق (ESC)',
      'lb.next': '← التالي',
      'dl.kicker': 'جاهز لأجهزة Android و iOS',
      'dl.title': 'حمّل TrueURL',
      'dl.sub':
        'الحماية الأساسية مجانية 100% وخالية من الإعلانات دائماً. ستتفعّل روابط المتاجر الرسمية هنا فور اعتماد النشر.',
      'dl.status': 'اختبار مغلق • قريباً',
      'dl.liveIos': 'متوفر الآن • حمّل التطبيق',
      'dl.notePrefix': 'للدعم أو طلبات التجربة المبكرة:',
      'priv.kicker': 'معمارية الخصوصية أولاً',
      'priv.title': 'بياناتك لا تغادر هاتفك أبداً',
      'priv.body':
        'لا يحتوي TrueURL على أي خوادم سحابية أو قواعد بيانات أو حسابات أو أدوات تتبع وإعلانات. جميع رسائلك وروابطك تبقى حصرياً داخل هاتفك.',
      'priv.cta': 'اقرأ سياسة الخصوصية الكاملة',
      'priv.p1': 'صفر طلبات شبكة في الخلفية (بدون fetch / axios)',
      'priv.p2': 'بدون حسابات أو إعلانات أو أدوات تتبع',
      'priv.p3': 'سجل محلي فقط ويُمسح بلمسة واحدة',
      'foot.privacy': 'سياسة الخصوصية',
      'foot.support': 'الدعم والأسئلة الشائعة',
      'foot.terms': 'شروط الاستخدام',
    },
  };

  var GALLERY_CAPTIONS = {
    tr: [
      { slug: '1-hero', title: '1. Tıklama. Önce Gerçek Linki Gör.', desc: '%100 reklamsız & çevrimdışı 8 katmanlı tehdit motoru ve sıfır sunucu mimarisi.' },
      { slug: '2-safe', title: '2. Hepsi Bir Arada Güvenlik', desc: 'QR Kamera Kalkanı, Oltalama Koruması, Marka Taklidi tespiti ve Sıfır Sunucu gizliliği.' },
      { slug: '3-caution', title: '3. Tuzakları Anında Durdur', desc: 'Sahte banka, kargo, Punycode ve Base64 tuzaklarını 100/100 Yüksek Risk uyarısıyla durdurur.' },
      { slug: '4-danger', title: '4. Tek Dokunuşla Güvende Kal', desc: 'QR kodları ve tıklanan linkler tarayıcı açılmadan önce anında çevrimdışı denetlenir.' },
      { slug: '5-intel', title: '5. %100 Reklamsız Koruma', desc: 'Sıfır reklam, uçak modunda bile çalışan motor, QR Kamera ve 5 dil (TR/EN/DE/ES/AR).' },
      { slug: '6-privacy', title: '6. Verilerin Telefonunda Kalır', desc: '0 Byte sunucu aktarımı, yerel gizli mod ve tek dokunuşla silme garantisi.' },
    ],
    en: [
      { slug: '1-hero', title: '1. Don\'t Tap. See the Real Link.', desc: '100% ad-free & offline 8-layer phishing engine with zero-server architecture.' },
      { slug: '2-safe', title: '2. All-in-One Link Protection', desc: 'Safe QR Camera, Phishing Shield, Brand Spoof Detection, and Zero-Server privacy.' },
      { slug: '3-caution', title: '3. Stop Phishing Traps Instantly', desc: 'Catches fake banking, Punycode homographs, and Base64 traps with a clear 100/100 alert.' },
      { slug: '4-danger', title: '4. Stay Safe in One Tap', desc: 'QR codes and tapped links are inspected offline before any browser page loads.' },
      { slug: '5-intel', title: '5. 100% Ad-Free Protection', desc: 'Zero ads, offline engine, Safe QR Camera, WHOIS/SSL shortcuts, and 5 languages.' },
      { slug: '6-privacy', title: '6. Your Data Stays on Your Phone', desc: '0 bytes sent to servers, local incognito history, and one-tap wipe.' },
    ],
    de: [
      { slug: '1-hero', title: '1. Nicht klicken. Erst den echten Link sehen.', desc: '100 % werbefreie 8-Stufen-Offline-Engine mit Null-Server-Architektur.' },
      { slug: '2-safe', title: '2. Alles-in-einem Link-Schutz', desc: 'QR-Kamera-Schutz, Phishing-Abwehr, Marken-Check und Null-Server-Privatsphäre.' },
      { slug: '3-caution', title: '3. Fallen sofort stoppen', desc: 'Entlarvt Fake-Banken, Punycode-Tricks und Base64-Ziele mit klarer 100/100 Warnung.' },
      { slug: '4-danger', title: '4. Mit einem Tipp sicher bleiben', desc: 'QR-Codes und angetippte Links werden offline vor dem Browserstart geprüft.' },
      { slug: '5-intel', title: '5. 100 % Werbefreier Schutz', desc: 'Null Werbung, Offline-Engine, QR-Kamera, WHOIS/SSL und 5 Sprachen.' },
      { slug: '6-privacy', title: '6. Deine Daten bleiben auf deinem Handy', desc: '0 Byte an Server, lokaler Inkognito-Modus und Ein-Tipp-Löschung.' },
    ],
    es: [
      { slug: '1-hero', title: '1. No toques. Mira el enlace real.', desc: 'Motor offline de 8 capas 100 % sin anuncios y con arquitectura de cero servidores.' },
      { slug: '2-safe', title: '2. Protección Todo en Uno', desc: 'Cámara QR Segura, Escudo Phishing, Suplantación de Marca y Cero Servidores.' },
      { slug: '3-caution', title: '3. Frena trampas al instante', desc: 'Detecta bancos falsos, Punycode y enlaces Base64 con alerta clara 100/100.' },
      { slug: '4-danger', title: '4. Seguro con un toque', desc: 'Los códigos QR y enlaces se inspeccionan offline antes de abrir el navegador.' },
      { slug: '5-intel', title: '5. Protección 100 % Sin Anuncios', desc: 'Cero anuncios, motor sin conexión, Cámara QR, WHOIS/SSL y 5 idiomas.' },
      { slug: '6-privacy', title: '6. Tus datos quedan en tu teléfono', desc: '0 bytes enviados a servidores, historial local incógnito y borrado en un toque.' },
    ],
    ar: [
      { slug: '1-hero', title: '1. لا تنقر. اكشف الرابط الحقيقي أولاً.', desc: 'محرك كشف تصيد محلي من 8 طبقات بدون إنترنت وبلا إعلانات وصفر خوادم.' },
      { slug: '2-safe', title: '2. حماية شاملة في تطبيق واحد', desc: 'كاميرا QR الآمنة، درع التصيد، كشف انتحال العلامات وخصوصية بلا خوادم.' },
      { slug: '3-caution', title: '3. أوقف الفخاخ فوراً', desc: 'يكشف البنوك المزيفة وأحرف Punycode وروابط Base64 بتنبيه واضح 100/100.' },
      { slug: '4-danger', title: '4. ابقَ آمناً بلمسة واحدة', desc: 'يفحص رموز QR والروابط محلياً قبل فتح أي صفحة في المتصفح.' },
      { slug: '5-intel', title: '5. حماية 100% بدون إعلانات', desc: 'صفر إعلانات، محرك بدون إنترنت، كاميرا QR، أدوات WHOIS/SSL و 5 لغات.' },
      { slug: '6-privacy', title: '6. بياناتك تبقى في هاتفك فقط', desc: '0 بايت للخوادم، وضع خفي محلي، ومسح السجل بلمسة واحدة.' },
    ],
  };

  function detectInitialLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (SUPPORTED.indexOf(saved) !== -1) {
        return saved;
      }
    } catch (e) {
      // Ignore storage restrictions
    }
    var browserLang = (navigator.language || 'en').toLowerCase().slice(0, 2);
    return SUPPORTED.indexOf(browserLang) !== -1 ? browserLang : 'en';
  }

  function getActiveList() {
    var caps = GALLERY_CAPTIONS[currentLang] || GALLERY_CAPTIONS.en;
    return caps.map(function (c) {
      return {
        src: 'screenshots/' + currentPlatform + '-' + currentLang + '-' + c.slug + '.png',
        title: c.title,
        desc: c.desc,
      };
    });
  }

  function renderGallery() {
    var grid = document.getElementById('screenshots-grid');
    if (!grid) return;

    var dict = UI_I18N[currentLang] || UI_I18N.en;
    var zoomLabel = dict['scr.zoom'] || 'Zoom HD';
    var items = getActiveList();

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
      img.loading = idx < 2 ? 'eager' : 'lazy';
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
    if (SUPPORTED.indexOf(lang) === -1) lang = 'en';
    currentLang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-set-lang') === lang);
    });

    var dict = UI_I18N[lang] || UI_I18N.en;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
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
