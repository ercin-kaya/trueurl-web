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
      'hero.m2Val': '9 Katman • 630K+',
      'hero.m2': 'Çevrimdışı Motor & Tehdit İndeksi',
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
        'TrueURL 9 katmanlı yapısal analizi ve 630.000+ alan adlık tek yönlü çevrimdışı tehdit indeksini birleştirerek en yeni dolandırıcılık girişimlerini bile saniyesinde durdurur.',
      'feat.f1t': 'Punycode, Homograph & 630K+ İndeks',
      'feat.f1b':
        'Kiril/Yunan sahte harflerini (xn--), "@" tuzaklarını, doğrudan IP/portları ve 630.000+ alan adlık çevrimdışı tehdit indeksini milisaniyede tarar.',
      'feat.f2t': 'Kameradan URL (OCR) & Güvenli QR',
      'feat.f2b':
        'Broşür, afiş veya PC ekranındaki yazılı URL\'leri kamerayla çevrimdışı okur; QR kodlardaki web, arama (tel:), SMS ve açık Wi-Fi tuzaklarını engeller.',
      'feat.f3t': 'Siteye Girmeden Röntgen & Base64',
      'feat.f3b':
        'İsteğe bağlı Siteye Girmeden Röntgen (JS & çerez kapalı) ile gizli yönlendirmeleri ve kredi kartı/şifre formlarını açığa çıkarır; Base64 parametrelerini çözer.',
      'feat.f4t': 'Görsel Kart, Rapor & Anonim Paylaşım',
      'feat.f4b':
        'Sonuçları TrueURL PNG güvenlik kartı olarak paylaşın, geçmişten detaylı koruma raporu oluşturun ve Instagram/TikTok (?igsh=, ?si=) profil izlerini tek dokunuşla silin.',
      'feat.f5t': 'Marka Taklidi, Bahis & Alışveriş Kontrolü',
      'feat.f5b':
        'SMS sosyal mühendislik tuzaklarını, dönen yasa dışı bahis sitelerini ve sahte e-ticaret reklamlarını yakalar; tek dokunuşla RDAP alan adı yaşı, ETBİS ve Şikayetvar kontrolü sunar.',
      'feat.f6t': 'Android Link Kalkanı & iOS Share',
      'feat.f6b':
        'Android\'de varsayılan tarayıcı köprüsüyle tıklama öncesi koruma; iPhone\'da sıfır kurulumlu yerleşik "TrueURL Share" uzantısıyla Safari, WhatsApp ve Mesajlar\'dan anında analiz.',
      'guide.kicker': 'Tam Koruma Rehberi',
      'guide.title': 'Android Link Kalkanı & iOS Sıfır Kurulum',
      'guide.sub':
        'Android\'de varsayılan tarayıcı olarak, iPhone\'da ise yerleşik TrueURL Share uzantısı ve QR / OCR kamerayla her bağlantıyı tarayıcı açılmadan denetleyin.',
      'guide.stepsLabel': '3 Adımda Kullanım',
      'guide.g1Badge': 'Android • Tıklama Öncesi Kalkan',
      'guide.g1Title': 'Varsayılan Tarayıcı Yapınca Neler Kazanırsınız?',
      'guide.g1b1': 'SMS, WhatsApp, Telegram ve E-posta\'da tıkladığınız her link tarayıcı açılmadan önce TrueURL\'den geçer.',
      'guide.g1b2': 'Risk 0–100 puanıyla anında gösterilir; güvenliyse seçtiğiniz Chrome/Brave/Firefox tarayıcısında açılır.',
      'guide.g1b3': 'Instagram/Facebook gibi uygulama içi tarayıcılarda ise Paylaş → TrueURL ile anında tarama yapabilirsiniz.',
      'guide.g1s1': 'Ayarlar → Uygulamalar → Varsayılan Uygulamalar → Tarayıcı bölümünden TrueURL\'yi seçin.',
      'guide.g1s2': 'TrueURL Ayarlar ekranından güvenli linklerin açılacağı favori tarayıcınızı (Chrome, Brave, Firefox) seçin.',
      'guide.g1s3': 'Hepsi bu kadar! Artık dışarıdan tıklanan her link önce çevrimdışı güvenlik kalkanından geçer.',
      'guide.g2Badge': 'iOS & Android • Sıfır Kurulum',
      'guide.g2Title': 'iPhone "TrueURL Share", QR & Kamera OCR',
      'guide.g2b1': 'iPhone\'da Kestirmeler kurulumu gerekmeden WhatsApp, Safari veya SMS\'te "Paylaş → TrueURL Share" ile anında analiz.',
      'guide.g2b2': 'Restoran, otopark QR kodlarını (web, tel:, SMS, Wi-Fi) ve broşür/PC ekranındaki yazılı URL\'leri %100 çevrimdışı tarar.',
      'guide.g2b3': 'Geçmiş ekranından engellenen/erişilen tüm linklerin detaylı güvenlik raporunu ve paylaşılabilir PNG kartlarını üretir.',
      'guide.g2s1': 'iPhone\'da herhangi bir link veya mesajda Paylaş menüsünü açıp "TrueURL Share" simgesine dokunun.',
      'guide.g2s2': 'Ana ekrandan "Kameradan URL" veya alt menüden "QR Kamera" ile yazılı linkleri ve QR kodları anında okuyun.',
      'guide.g2s3': 'Riskli linkleri tek dokunuşla TrueURL görsel güvenlik kartı olarak sevdiklerinize gönderip onları da koruyun.',
      'scr.kicker': 'Mobil Uygulama Arayüzü',
      'scr.title': 'Android & iOS Deneyimi',
      'scr.sub':
        'Mat Siyah, Siber Turuncu & Saf Beyaz özgün tasarım (varsayılan Açık Tema + Koyu Tema). Tam boy Ultra HD incelemek için herhangi bir ekrana tıklayın.',
      'scr.zoom': 'HD Büyüt',
      'lb.prev': '← Önceki',
      'lb.close': 'Kapat (ESC)',
      'lb.next': 'Sonraki →',
      'dl.kicker': 'iOS\'ta Yayında • Android Yakında',
      'dl.title': 'TrueURL\'yi İndir',
      'dl.sub':
        'Temel sürüm her zaman %100 ücretsiz ve reklamsız. iPhone için App Store\'da hemen indirebilir, Android sürümünü yakında Google Play\'den edinebilirsiniz.',
      'dl.status': 'Kapalı Testte • Yakında',
      'dl.liveIos': 'Yayında • Hemen İndir',
      'dl.notePrefix': 'Destek ve erken test talepleri için:',
      'priv.kicker': 'Önce Gizlilik Mimarisi',
      'priv.title': 'Verileriniz Cihazınızdan Asla Dışarı Çıkmaz',
      'priv.body':
        'TrueURL kullanıcı hesabı, reklam SDK\'sı veya analitik takipçisi içermez. Analiz ettiğiniz özel SMS mesajları, fotoğraflar ve bağlantılar yalnızca telefonunuzda kalır.',
      'priv.cta': 'Gizlilik Politikasının Tamamını Oku',
      'priv.p1': 'Taradığınız hiçbir link veya mesaj sunucuya gönderilmez',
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
      'hero.m2Val': '9 Layers • 630K+',
      'hero.m2': 'Offline Engine & Threat Index',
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
        'TrueURL combines a 9-layer structural threat engine with a 630,000+ domain one-way offline threat index to stop zero-day phishing and scam traps in milliseconds.',
      'feat.f1t': 'Punycode, Homograph & 630K+ Index',
      'feat.f1b':
        'Decodes Cyrillic/Greek lookalike domains (xn--), "@" traps, raw IPs/ports, and matches a 630,000+ domain offline threat index locally.',
      'feat.f2t': 'Camera URL OCR & Safe QR Shield',
      'feat.f2b':
        'Reads printed or on-screen URLs from posters and PC monitors 100% offline via camera OCR, and guards QR codes (web, tel:, SMS, open Wi-Fi).',
      'feat.f3t': 'Safe X-Ray Preview & Base64 Unwrapper',
      'feat.f3b':
        'On-demand Safe X-Ray (zero JS & zero cookies) uncovers hidden redirects and card/password forms without opening a browser; decodes Base64 traps.',
      'feat.f4t': 'Visual Card, Report & Anonymous Share',
      'feat.f4b':
        'Export branded TrueURL PNG security cards, view detailed blocked/opened history reports, and strip Instagram/TikTok (?igsh=, ?si=) profile trackers in 1 tap.',
      'feat.f5t': 'Brand Spoof, Gambling & Shopping Check',
      'feat.f5b':
        'Catches SMS social-engineering lures, rotating unlicensed betting mirrors, and fake store ads — with on-demand RDAP domain age and Trustpilot/ScamAdviser checks.',
      'feat.f6t': 'Android Link Guard & Native iOS Share',
      'feat.f6b':
        'Pre-click Default Browser shield on Android and zero-setup native "TrueURL Share" extension on iPhone for Safari, Messages, and WhatsApp.',
      'guide.kicker': 'Full Protection Guide',
      'guide.title': 'Android Link Guard & Zero-Setup iOS Share',
      'guide.sub':
        'Use TrueURL as your default browser on Android or via the native TrueURL Share extension and QR / OCR camera on iPhone to inspect every link before opening.',
      'guide.stepsLabel': '3-Step Guide',
      'guide.g1Badge': 'Android • Pre-Click Shield',
      'guide.g1Title': 'What You Gain as Default Browser',
      'guide.g1b1': 'Every link tapped in SMS, WhatsApp, Telegram, or Email passes through TrueURL before any browser loads.',
      'guide.g1b2': 'Instant 0–100 offline risk verdict; safe links open cleanly in your chosen Chrome, Brave, or Firefox browser.',
      'guide.g1b3': 'For in-app WebViews like Instagram or Facebook, simply use Share → TrueURL for instant inspection.',
      'guide.g1s1': 'Open Settings → Apps → Default Apps → Browser App and select TrueURL.',
      'guide.g1s2': 'Inside TrueURL Settings, pick your preferred real browser (Chrome, Brave, Firefox) for safe handoff.',
      'guide.g1s3': 'Done! External links now pass through your offline security shield before opening.',
      'guide.g2Badge': 'iOS & Android • Zero Setup',
      'guide.g2Title': 'iPhone "TrueURL Share", QR & Camera OCR',
      'guide.g2b1': 'Inspect links directly from Safari, WhatsApp, or Messages via "Share → TrueURL Share" on iPhone with zero Shortcuts setup.',
      'guide.g2b2': 'Scans restaurant/parking QR codes (web, tel:, SMS, Wi-Fi) and reads printed/screen URLs 100% offline via Camera OCR.',
      'guide.g2b3': 'Generate detailed protection reports from History and share branded TrueURL PNG warning cards with friends & family.',
      'guide.g2s1': 'On iPhone, tap Share on any link or message and choose "TrueURL Share" for an instant verdict.',
      'guide.g2s2': 'Tap "Camera URL" on the home screen or "QR Camera" below to scan printed links and QR codes offline.',
      'guide.g2s3': 'Share branded TrueURL PNG warning cards in 1 tap to alert others before they click.',
      'scr.kicker': 'Mobile App Interface',
      'scr.title': 'Android & iOS Experience',
      'scr.sub':
        'Signature Matte Black, Cyber Orange & Crisp White design (Light default + Dark mode). Click any screen to inspect in full Ultra HD.',
      'scr.zoom': 'Zoom HD',
      'lb.prev': '← Prev',
      'lb.close': 'Close (ESC)',
      'lb.next': 'Next →',
      'dl.kicker': 'Live on iOS • Android Coming Soon',
      'dl.title': 'Download TrueURL',
      'dl.sub':
        'Core protection is always 100% free and ad-free. Download live now on the App Store for iPhone, with Google Play launching soon.',
      'dl.status': 'Closed Beta • Coming Soon',
      'dl.liveIos': 'Live Now • Download',
      'dl.notePrefix': 'For support or early beta inquiries:',
      'priv.kicker': 'Privacy-First Architecture',
      'priv.title': 'Your Data Never Leaves Your Device',
      'priv.body':
        'TrueURL has no accounts, no analytics, and no ad SDKs. Your pasted SMS messages, camera frames, and scanned URLs stay strictly on your phone.',
      'priv.cta': 'Read Full Privacy Policy',
      'priv.p1': 'Zero scanned URLs or messages are ever sent to servers',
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
      'hero.m2Val': '9 Stufen • 630K+',
      'hero.m2': 'Offline-Engine & Bedrohungsindex',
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
        'TrueURL kombiniert eine 9-stufige Strukturanalyse mit einem lokalen Bedrohungsindex aus über 630.000 Domains, um selbst brandneue Betrugslinks in Millisekunden zu stoppen.',
      'feat.f1t': 'Punycode, Homograph & 630K+ Index',
      'feat.f1b':
        'Dekodiert täuschende kyrillische/griechische Zeichen (xn--), "@"-Fallen, IPs/Ports und gleicht über 630.000 schädliche Domains lokal ab.',
      'feat.f2t': 'Kamera-URL (OCR) & QR-Schutz',
      'feat.f2b':
        'Liest gedruckte oder Bildschirm-URLs per Offline-OCR mit der Kamera und prüft QR-Codes (Web, Tel:, SMS, offenes WLAN) vor dem Öffnen.',
      'feat.f3t': 'Sicherer Röntgen-Check & Base64',
      'feat.f3b':
        'Prüft Seiten auf Wunsch ohne Browser, JavaScript oder Cookies auf versteckte Weiterleitungen sowie Karten-/Passwortformulare und dekodiert Base64.',
      'feat.f4t': 'Bildkarte, Bericht & Anonymes Teilen',
      'feat.f4b':
        'Teile gebrandete TrueURL-PNG-Karten, erstelle Detailberichte im Verlauf und entferne Instagram/TikTok-Profiltracker (?igsh=, ?si=) mit einem Tipp.',
      'feat.f5t': 'Marken-Check, Glücksspiel & Shop-Schutz',
      'feat.f5b':
        'Erkennt SMS-Social-Engineering, illegale Wett-Spiegel und Fake-Shops — inklusive optionaler RDAP-Alter- und Trustpilot/ScamAdviser-Prüfung.',
      'feat.f6t': 'Android Link-Schutz & iOS Share',
      'feat.f6b':
        'Standard-Browser-Schutz unter Android und native „TrueURL Share“-Erweiterung auf dem iPhone ohne Kurzbefehle-Einrichtung.',
      'guide.kicker': 'Vollständiger Schutz-Leitfaden',
      'guide.title': 'Android Link-Schutz & iOS Sofort-Start',
      'guide.sub':
        'Lege TrueURL unter Android als Standard-Browser fest oder nutze die native iOS-Erweiterung TrueURL Share sowie die QR- und OCR-Kamera.',
      'guide.stepsLabel': 'In 3 Schritten bereit',
      'guide.g1Badge': 'Android • Schutz vor dem Klick',
      'guide.g1Title': 'Vorteile als Standard-Browser',
      'guide.g1b1': 'Jeder Link aus SMS, WhatsApp, Telegram oder E-Mail wird vor dem Browserstart offline geprüft.',
      'guide.g1b2': 'Sofortiges 0–100 Risikourteil; sichere Links öffnen direkt in Chrome, Brave oder Firefox.',
      'guide.g1b3': 'In In-App-Browsern (Instagram/Facebook) genügt Teilen → TrueURL für den Sofort-Check.',
      'guide.g1s1': 'Einstellungen → Apps → Standard-Apps → Browser-App öffnen und TrueURL wählen.',
      'guide.g1s2': 'In den TrueURL-Einstellungen deinen bevorzugten Browser für sichere Links festlegen.',
      'guide.g1s3': 'Fertig! Externe Links durchlaufen ab sofort zuerst deinen Offline-Schutzschild.',
      'guide.g2Badge': 'iOS & Android • Ohne Einrichtung',
      'guide.g2Title': 'iPhone „TrueURL Share“, QR & Kamera-OCR',
      'guide.g2b1': 'Prüfe Links direkt aus Safari, WhatsApp oder Nachrichten über „Teilen → TrueURL Share“ ohne Kurzbefehle.',
      'guide.g2b2': 'Scannt QR-Codes (Web, Tel:, SMS, WLAN) sowie gedruckte oder Bildschirm-URLs zu 100 % offline.',
      'guide.g2b3': 'Erstellt detaillierte Schutzberichte im Verlauf und teilbare TrueURL-PNG-Warnkarten.',
      'guide.g2s1': 'Auf dem iPhone bei jedem Link „Teilen → TrueURL Share“ wählen.',
      'guide.g2s2': 'Auf dem Startbildschirm „Kamera-URL“ oder unten „QR-Kamera“ für gedruckte Links und QR-Codes öffnen.',
      'guide.g2s3': 'Riskante Links als gebrandete TrueURL-PNG-Karte teilen und andere rechtzeitig warnen.',
      'scr.kicker': 'Mobile Benutzeroberfläche',
      'scr.title': 'Android & iOS Erlebnis',
      'scr.sub':
        'Eigenständiges Mattschwarz, Cyber-Orange & Reinweiß Design (Standard Hellmodus + Dunkelmodus). Klicke auf eine Ansicht für volle Ultra-HD-Größe.',
      'scr.zoom': 'HD Zoom',
      'lb.prev': '← Zurück',
      'lb.close': 'Schließen (ESC)',
      'lb.next': 'Weiter →',
      'dl.kicker': 'Live auf iOS • Android bald verfügbar',
      'dl.title': 'TrueURL herunterladen',
      'dl.sub':
        'Der Basisschutz bleibt immer 100 % kostenlos und werbefrei. Für iPhone jetzt im App Store verfügbar, Android folgt in Kürze auf Google Play.',
      'dl.status': 'Geschlossene Beta • Bald',
      'dl.liveIos': 'Jetzt verfügbar',
      'dl.notePrefix': 'Für Support oder frühe Tests:',
      'priv.kicker': 'Datenschutz-Architektur',
      'priv.title': 'Deine Daten verlassen niemals dein Gerät',
      'priv.body':
        'TrueURL nutzt keine Konten, keine Analyse-Tracker und keine Werbe-SDKs. Deine SMS-Nachrichten, Kamerabilder und geprüften Links bleiben ausschließlich auf deinem Gerät.',
      'priv.cta': 'Vollständige Datenschutzerklärung lesen',
      'priv.p1': 'Kein geprüfter Link oder Text wird jemals an Server gesendet',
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
      'hero.m2Val': '9 Capas • 630K+',
      'hero.m2': 'Motor offline e índice de amenazas',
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
        'TrueURL combina un motor estructural de 9 capas con un índice offline de más de 630.000 dominios peligrosos para frenar fraudes recién creados en milisegundos.',
      'feat.f1t': 'Punycode, Homograph e Índice 630K+',
      'feat.f1b':
        'Decodifica caracteres cirílicos/griegos engañosos (xn--), trampas "@", IPs/puertos y comprueba más de 630.000 dominios maliciosos localmente.',
      'feat.f2t': 'URL por cámara (OCR) y QR seguro',
      'feat.f2b':
        'Lee enlaces impresos o en pantalla de PC 100 % offline con la cámara y protege códigos QR de web, llamadas (tel:), SMS y Wi-Fi abierto.',
      'feat.f3t': 'Rayos X seguro y decodificador Base64',
      'feat.f3b':
        'Vista previa opcional sin JS ni cookies que revela redirecciones ocultas y formularios de tarjeta o contraseña; decodifica parámetros Base64.',
      'feat.f4t': 'Tarjeta visual, informe y envío anónimo',
      'feat.f4b':
        'Comparte tarjetas PNG de TrueURL, genera informes detallados en el historial y borra rastreadores de perfil (?igsh=, ?si=) en 1 toque.',
      'feat.f5t': 'Suplantación, apuestas y tiendas falsas',
      'feat.f5b':
        'Detecta ingeniería social en SMS, sitios de apuestas sin licencia y tiendas falsas, con consulta RDAP de antigüedad y accesos a Trustpilot/ScamAdviser.',
      'feat.f6t': 'Escudo Android e iOS TrueURL Share',
      'feat.f6b':
        'Escudo pre-clic como navegador predeterminado en Android y extensión nativa "TrueURL Share" en iPhone sin configurar Atajos.',
      'guide.kicker': 'Guía de Protección Total',
      'guide.title': 'Escudo Android e iOS Sin Configuración',
      'guide.sub':
        'Usa TrueURL como navegador predeterminado en Android o mediante la extensión nativa TrueURL Share y cámara QR/OCR en iPhone.',
      'guide.stepsLabel': 'En 3 pasos',
      'guide.g1Badge': 'Android • Escudo Pre-Clic',
      'guide.g1Title': 'Qué ganas al usarlo como navegador predeterminado',
      'guide.g1b1': 'Cada enlace tocado en SMS, WhatsApp, Telegram o correo pasa por TrueURL antes de cargar.',
      'guide.g1b2': 'Puntaje offline 0–100 al instante; los enlaces seguros se abren en Chrome, Brave o Firefox.',
      'guide.g1b3': 'En navegadores internos (Instagram/Facebook), solo toca Compartir → TrueURL.',
      'guide.g1s1': 'Abre Ajustes → Aplicaciones → Aplicaciones predeterminadas → Navegador y elige TrueURL.',
      'guide.g1s2': 'En los Ajustes de TrueURL selecciona tu navegador real favorito para enlaces seguros.',
      'guide.g1s3': '¡Listo! Tus enlaces externos ahora pasan primero por el escudo offline.',
      'guide.g2Badge': 'iOS y Android • Cero Configuración',
      'guide.g2Title': 'iPhone "TrueURL Share", QR y Cámara OCR',
      'guide.g2b1': 'En iPhone analiza enlaces desde Safari, WhatsApp o Mensajes con "Compartir → TrueURL Share" sin Atajos.',
      'guide.g2b2': 'Escanea códigos QR (web, tel:, SMS, Wi-Fi) y lee URLs impresas o en pantalla 100 % sin conexión.',
      'guide.g2b3': 'Genera informes de protección en el historial y comparte tarjetas PNG de alerta con un toque.',
      'guide.g2s1': 'En iPhone toca Compartir en cualquier enlace y selecciona "TrueURL Share".',
      'guide.g2s2': 'Usa "URL cámara" en inicio o "Cámara QR" abajo para leer enlaces impresos y códigos QR offline.',
      'guide.g2s3': 'Comparte tarjetas visuales PNG de TrueURL para avisar a tus contactos antes de que hagan clic.',
      'scr.kicker': 'Interfaz móvil',
      'scr.title': 'Experiencia Android e iOS',
      'scr.sub':
        'Diseño exclusivo Negro Mate, Naranja Cyber y Blanco Puro (Modo Claro por defecto + Oscuro). Toca cualquier pantalla para verla en Ultra HD.',
      'scr.zoom': 'Ampliar HD',
      'lb.prev': '← Anterior',
      'lb.close': 'Cerrar (ESC)',
      'lb.next': 'Siguiente →',
      'dl.kicker': 'Disponible en iOS • Android muy pronto',
      'dl.title': 'Descargar TrueURL',
      'dl.sub':
        'La protección principal siempre será 100 % gratuita y sin anuncios. Ya disponible para iPhone en App Store; Google Play llegará muy pronto.',
      'dl.status': 'Beta cerrada • Pronto',
      'dl.liveIos': 'Disponible ahora',
      'dl.notePrefix': 'Para soporte o pruebas anticipadas:',
      'priv.kicker': 'Arquitectura de privacidad primero',
      'priv.title': 'Tus datos nunca salen de tu dispositivo',
      'priv.body':
        'TrueURL no usa cuentas, analíticas ni SDKs publicitarios. Tus mensajes SMS, fotos de cámara y enlaces analizados permanecen estrictamente en tu teléfono.',
      'priv.cta': 'Leer la política de privacidad completa',
      'priv.p1': 'Ningún enlace ni mensaje analizado se envía jamás a servidores',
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
      'hero.m2Val': '9 طبقات • +630K',
      'hero.m2': 'محرك محلي وفهرس تهديدات',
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
        'يجمع TrueURL بين محرك تحليل بنيوي من 9 طبقات وفهرس تهديدات محلي يضم أكثر من 630,000 نطاق خبيث لإيقاف أحدث محاولات الاحتيال خلال أجزاء من الثانية.',
      'feat.f1t': 'Punycode والأحرف المخادعة وفهرس +630K',
      'feat.f1b':
        'يكشف الأحرف السيريلية واليونانية المخادعة (xn--) وفخ "@" وعناوين IP ويطابق أكثر من 630,000 نطاق ضار محلياً.',
      'feat.f2t': 'قارئ الروابط بالكاميرا (OCR) ودرع QR',
      'feat.f2b':
        'يقرأ الروابط المكتوبة على الأوراق والشاشات بالكاميرا دون إنترنت، ويفحص رموز QR للويب والمكالمات والرسائل وشبكات Wi-Fi.',
      'feat.f3t': 'الأشعة السينية الآمنة وفك Base64',
      'feat.f3b':
        'فحص اختياري دون فتح المتصفح أو تشغيل JS أو الكوكيز لكشف التحويلات المخفية ونماذج البطاقات وكلمات المرور مع فك Base64.',
      'feat.f4t': 'البطاقة المصوّرة والتقرير والمشاركة المجهولة',
      'feat.f4b':
        'شارك بطاقة TrueURL المصوّرة (PNG)، أنشئ تقرير حماية مفصّلاً من السجل، واحذف معرّفات تتبع الحساب (?igsh=, ?si=) بلمسة واحدة.',
      'feat.f5t': 'انتحال العلامات والمراهنات وفحص المتاجر',
      'feat.f5b':
        'يرصد رسائل الاحتيال ومواقع المراهنات غير المرخصة والمتاجر الوهمية مع فحص عمر النطاق RDAP وتقييمات Trustpilot وScamAdviser.',
      'feat.f6t': 'درع Android وإضافة المشاركة iOS',
      'feat.f6b':
        'حماية قبل النقر كمتصفح افتراضي على Android، وإضافة المشاركة الأصلية "TrueURL Share" على iPhone دون أي إعدادات.',
      'guide.kicker': 'دليل الحماية الكاملة',
      'guide.title': 'درع Android ومشاركة iOS دون إعداد',
      'guide.sub':
        'اجعل TrueURL متصفحك الافتراضي على Android أو استخدم إضافة TrueURL Share الأصلية وكاميرا QR / OCR على iPhone لفحص كل رابط قبل فتحه.',
      'guide.stepsLabel': 'في 3 خطوات',
      'guide.g1Badge': 'Android • درع قبل النقر',
      'guide.g1Title': 'ماذا تكسب عند تعيينه كمتصفح افتراضي؟',
      'guide.g1b1': 'كل رابط تنقره في SMS أو واتساب أو تيليجرام أو البريد يمر عبر TrueURL قبل تحميل أي صفحة.',
      'guide.g1b2': 'تقييم خطورة فوري 0–100 بدون إنترنت؛ والروابط الآمنة تُفتح في Chrome أو Brave أو Firefox.',
      'guide.g1b3': 'وفي متصفحات Instagram وFacebook الداخلية استخدم مشاركة ← TrueURL للفحص الفوري.',
      'guide.g1s1': 'افتح الإعدادات ← التطبيقات ← التطبيقات الافتراضية ← تطبيق المتصفح واختر TrueURL.',
      'guide.g1s2': 'من إعدادات TrueURL اختر متصفحك الحقيقي المفضل لفتح الروابط الآمنة.',
      'guide.g1s3': 'انتهى الإعداد! كل رابط خارجي سيمر الآن عبر درع الحماية المحلي أولاً.',
      'guide.g2Badge': 'iOS و Android • بلا إعدادات',
      'guide.g2Title': 'مشاركة iPhone وكاميرا QR و OCR',
      'guide.g2b1': 'على iPhone افحص الروابط مباشرة من Safari أو واتساب أو الرسائل عبر "مشاركة ← TrueURL Share" دون أي اختصارات.',
      'guide.g2b2': 'تفحص رموز QR (ويب، مكالمات، SMS، Wi-Fi) وتقرأ الروابط المكتوبة على الورق أو الشاشة 100% دون إنترنت.',
      'guide.g2b3': 'تنشئ تقريراً مفصلاً للروابط المحظورة والمفتوحة وتشارك بطاقات تحذير PNG بعلامة TrueURL.',
      'guide.g2s1': 'على iPhone اضغط مشاركة على أي رابط أو رسالة واختر "TrueURL Share" للتحليل الفوري.',
      'guide.g2s2': 'استخدم "كاميرا URL" من الرئيسية أو "كاميرا QR" بالأسفل لقراءة الروابط والرموز دون إنترنت.',
      'guide.g2s3': 'شارك بطاقة الأمان المصوّرة بلمسة واحدة لتحذير عائلتك وأصدقائك قبل النقر.',
      'scr.kicker': 'واجهة التطبيق',
      'scr.title': 'تجربة Android و iOS',
      'scr.sub':
        'تصميم فاخر بالأسود المطفي والبرتقالي والأبيض النقي (المظهر الفاتح افتراضياً + الداكن). اضغط على أي شاشة لعرضها بدقة Ultra HD كاملة.',
      'scr.zoom': 'تكبير HD',
      'lb.prev': 'السابق →',
      'lb.close': 'إغلاق (ESC)',
      'lb.next': '← التالي',
      'dl.kicker': 'متوفر الآن على iOS • Android قريباً',
      'dl.title': 'حمّل TrueURL',
      'dl.sub':
        'الحماية الأساسية مجانية 100% وخالية من الإعلانات دائماً. حمّل التطبيق الآن على App Store لأجهزة iPhone، وقريباً على Google Play.',
      'dl.status': 'اختبار مغلق • قريباً',
      'dl.liveIos': 'متوفر الآن • حمّل التطبيق',
      'dl.notePrefix': 'للدعم أو طلبات التجربة المبكرة:',
      'priv.kicker': 'معمارية الخصوصية أولاً',
      'priv.title': 'بياناتك لا تغادر هاتفك أبداً',
      'priv.body':
        'لا يحتوي TrueURL على أي حسابات أو تحليلات أو إعلانات. جميع رسائلك وصور الكاميرا والروابط التي تفحصها تبقى حصرياً داخل هاتفك.',
      'priv.cta': 'اقرأ سياسة الخصوصية الكاملة',
      'priv.p1': 'لا يتم إرسال أي رابط أو رسالة تفحصها إلى أي خادم أبداً',
      'priv.p2': 'بدون حسابات أو إعلانات أو أدوات تتبع',
      'priv.p3': 'سجل محلي فقط ويُمسح بلمسة واحدة',
      'foot.privacy': 'سياسة الخصوصية',
      'foot.support': 'الدعم والأسئلة الشائعة',
      'foot.terms': 'شروط الاستخدام',
    },
  };

  var GALLERY_CAPTIONS = {
    tr: [
      { slug: '1-hero', title: '1. Tıklama. Önce Gerçek Linki Gör.', desc: '%100 reklamsız & çevrimdışı 9 katmanlı tehdit motoru ve 630K+ tehdit indeksi.' },
      { slug: '2-safe', title: '2. Hepsi Bir Arada Güvenlik', desc: 'QR Kamera Kalkanı, Oltalama Koruması, Marka Taklidi tespiti ve Sıfır Sunucu gizliliği.' },
      { slug: '3-caution', title: '3. Tuzakları Anında Durdur', desc: 'Sahte banka, kargo, Punycode ve Base64 tuzaklarını 100/100 Yüksek Risk uyarısıyla durdurur.' },
      { slug: '4-danger', title: '4. Tek Dokunuşla Güvende Kal', desc: 'QR kodları ve tıklanan linkler tarayıcı açılmadan önce anında çevrimdışı denetlenir.' },
      { slug: '5-intel', title: '5. %100 Reklamsız Koruma', desc: 'Sıfır reklam, uçak modunda bile çalışan motor, QR Kamera ve 5 dil (TR/EN/DE/ES/AR).' },
      { slug: '6-privacy', title: '6. Verilerin Telefonunda Kalır', desc: '0 Byte sunucu aktarımı, yerel gizli mod ve tek dokunuşla silme garantisi.' },
    ],
    en: [
      { slug: '1-hero', title: '1. Don\'t Tap. See the Real Link.', desc: '100% ad-free & offline 9-layer phishing engine with 630K+ offline threat index.' },
      { slug: '2-safe', title: '2. All-in-One Link Protection', desc: 'Safe QR Camera, Phishing Shield, Brand Spoof Detection, and Zero-Server privacy.' },
      { slug: '3-caution', title: '3. Stop Phishing Traps Instantly', desc: 'Catches fake banking, Punycode homographs, and Base64 traps with a clear 100/100 alert.' },
      { slug: '4-danger', title: '4. Stay Safe in One Tap', desc: 'QR codes and tapped links are inspected offline before any browser page loads.' },
      { slug: '5-intel', title: '5. 100% Ad-Free Protection', desc: 'Zero ads, offline engine, Safe QR Camera, WHOIS/SSL shortcuts, and 5 languages.' },
      { slug: '6-privacy', title: '6. Your Data Stays on Your Phone', desc: '0 bytes sent to servers, local incognito history, and one-tap wipe.' },
    ],
    de: [
      { slug: '1-hero', title: '1. Nicht klicken. Erst den echten Link sehen.', desc: '100 % werbefreie 9-Stufen-Offline-Engine mit über 630K Bedrohungsindex.' },
      { slug: '2-safe', title: '2. Alles-in-einem Link-Schutz', desc: 'QR-Kamera-Schutz, Phishing-Abwehr, Marken-Check und Null-Server-Privatsphäre.' },
      { slug: '3-caution', title: '3. Fallen sofort stoppen', desc: 'Entlarvt Fake-Banken, Punycode-Tricks und Base64-Ziele mit klarer 100/100 Warnung.' },
      { slug: '4-danger', title: '4. Mit einem Tipp sicher bleiben', desc: 'QR-Codes und angetippte Links werden offline vor dem Browserstart geprüft.' },
      { slug: '5-intel', title: '5. 100 % Werbefreier Schutz', desc: 'Null Werbung, Offline-Engine, QR-Kamera, WHOIS/SSL und 5 Sprachen.' },
      { slug: '6-privacy', title: '6. Deine Daten bleiben auf deinem Handy', desc: '0 Byte an Server, lokaler Inkognito-Modus und Ein-Tipp-Löschung.' },
    ],
    es: [
      { slug: '1-hero', title: '1. No toques. Mira el enlace real.', desc: 'Motor offline de 9 capas 100 % sin anuncios e índice offline de 630K+ amenazas.' },
      { slug: '2-safe', title: '2. Protección Todo en Uno', desc: 'Cámara QR Segura, Escudo Phishing, Suplantación de Marca y Cero Servidores.' },
      { slug: '3-caution', title: '3. Frena trampas al instante', desc: 'Detecta bancos falsos, Punycode y enlaces Base64 con alerta clara 100/100.' },
      { slug: '4-danger', title: '4. Seguro con un toque', desc: 'Los códigos QR y enlaces se inspeccionan offline antes de abrir el navegador.' },
      { slug: '5-intel', title: '5. Protección 100 % Sin Anuncios', desc: 'Cero anuncios, motor sin conexión, Cámara QR, WHOIS/SSL y 5 idiomas.' },
      { slug: '6-privacy', title: '6. Tus datos quedan en tu teléfono', desc: '0 bytes enviados a servidores, historial local incógnito y borrado en un toque.' },
    ],
    ar: [
      { slug: '1-hero', title: '1. لا تنقر. اكشف الرابط الحقيقي أولاً.', desc: 'محرك كشف تصيد محلي من 9 طبقات بدون إنترنت وبلا إعلانات وفهرس +630K.' },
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
