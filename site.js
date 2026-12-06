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
      'hero.verdictTitle': 'Yüksek Riskli Tehdit Tespit Edildi (5 bulgu)',
      'hero.verdictBody': 'Marka Taklidi Şüphesi: Garanti BBVA • Alt alan adı içine gizlenmiş sahte domain',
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
        'garanti.com.giris.dogrulama.xyz gibi alt alan adı katmanlarını, benzer yazımları (typosquatting) ve bilinen resmi alan adlarını çevrimdışı karşılaştırır.',
      'feat.f5t': 'Ücretsiz Hosting, IP, Port & Entropi',
      'feat.f5b':
        'web.app / pages.dev / duckdns.org gibi ücretsiz hosting istismarını, doğrudan/gizlenmiş IP adreslerini, riskli portları ve URL Shannon entropisini yakalar.',
      'feat.f6t': 'Link Kalkanı, Paylaşım & WHOIS / SSL',
      'feat.f6b':
        'SMS/WhatsApp mesajından otomatik URL ayıklar, Android\'de tıklama öncesi Link Kalkanı sunar ve dilerseniz tek dokunuşla WHOIS, SSL ve VirusTotal sorgusuna erişim verir.',
      'scr.kicker': 'Mobil Uygulama Arayüzü',
      'scr.title': 'Android & iOS Deneyimi',
      'scr.sub':
        'Obsidyen Karbon & Zümrüt-Turkuaz özgün tasarım. Tam boy Ultra HD incelemek için herhangi bir ekrana tıklayın.',
      'scr.zoom': 'HD Büyüt',
      'lb.prev': '← Önceki',
      'lb.close': 'Kapat (ESC)',
      'lb.next': 'Sonraki →',
      'dl.kicker': 'Android & iOS İçin Hazır',
      'dl.title': 'TrueURL\'yi İndir',
      'dl.sub':
        'Temel sürüm her zaman %100 ücretsiz ve reklamsız. Mağaza onayları tamamlanır tamamlanmaz doğrudan indirebilirsiniz.',
      'dl.status': 'Mağaza Onayında • Yakında',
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
      'hero.verdictTitle': 'High-Risk Threat Signals Detected (5 findings)',
      'hero.verdictBody': 'Brand Impersonation: Garanti BBVA • Fake domain embedded in subdomain',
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
      'feat.f6t': 'Link Guard, Share & WHOIS / SSL',
      'feat.f6b':
        'Auto-extracts links from full SMS/WhatsApp texts, offers Android pre-click Link Guard, and provides optional one-tap WHOIS, SSL, and VirusTotal lookups.',
      'scr.kicker': 'Mobile App Interface',
      'scr.title': 'Android & iOS Experience',
      'scr.sub':
        'Signature Obsidian Carbon & Emerald-Teal design. Click any screen to inspect in full Ultra HD.',
      'scr.zoom': 'Zoom HD',
      'lb.prev': '← Prev',
      'lb.close': 'Close (ESC)',
      'lb.next': 'Next →',
      'dl.kicker': 'Built for Android & iOS',
      'dl.title': 'Download TrueURL',
      'dl.sub':
        'Core protection is always 100% free and ad-free. Direct store links will go live below as soon as store review completes.',
      'dl.status': 'In Review • Coming Soon',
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
      'hero.verdictTitle': 'Hohe Gefahrensignale erkannt (5 Befunde)',
      'hero.verdictBody': 'Markenimitation: Garanti BBVA • Gefälschte Domain in Subdomain eingebettet',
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
      'feat.f6t': 'Link-Wächter, Teilen & WHOIS / SSL',
      'feat.f6b':
        'Extrahiert Links aus ganzen Nachrichten, schützt unter Android vor dem Klick und bietet optionale WHOIS-, SSL- und VirusTotal-Abfragen.',
      'scr.kicker': 'Mobile Benutzeroberfläche',
      'scr.title': 'Android & iOS Erlebnis',
      'scr.sub':
        'Eigenständiges Obsidian-Carbon & Smaragd-Türkis Design. Klicke auf eine Ansicht für volle Ultra-HD-Größe.',
      'scr.zoom': 'HD Zoom',
      'lb.prev': '← Zurück',
      'lb.close': 'Schließen (ESC)',
      'lb.next': 'Weiter →',
      'dl.kicker': 'Bereit für Android & iOS',
      'dl.title': 'TrueURL herunterladen',
      'dl.sub':
        'Der Basisschutz bleibt immer 100 % kostenlos und werbefrei. Direkte Store-Links erscheinen hier direkt nach der Freigabe.',
      'dl.status': 'In Prüfung • Demnächst',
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
      'hero.verdictTitle': 'Señales de alto riesgo detectadas (5 hallazgos)',
      'hero.verdictBody': 'Suplantación de marca: Garanti BBVA • Dominio falso oculto en subdominio',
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
      'feat.f6t': 'Escudo de enlaces y WHOIS / SSL',
      'feat.f6b':
        'Extrae enlaces de mensajes completos, ofrece Escudo pre-clic en Android y accesos opcionales a WHOIS, SSL y VirusTotal.',
      'scr.kicker': 'Interfaz móvil',
      'scr.title': 'Experiencia Android e iOS',
      'scr.sub':
        'Diseño exclusivo Obsidiana Carbón y Esmeralda-Turquesa. Toca cualquier pantalla para verla en Ultra HD.',
      'scr.zoom': 'Ampliar HD',
      'lb.prev': '← Anterior',
      'lb.close': 'Cerrar (ESC)',
      'lb.next': 'Siguiente →',
      'dl.kicker': 'Listo para Android e iOS',
      'dl.title': 'Descargar TrueURL',
      'dl.sub':
        'La protección principal siempre será 100 % gratuita y sin anuncios. Los enlaces oficiales se activarán aquí tras la aprobación.',
      'dl.status': 'En revisión • Próximamente',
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
      'hero.verdictTitle': 'تم رصد مؤشرات خطورة عالية (5 نتائج)',
      'hero.verdictBody': 'اشتباه انتحال علامة تجارية • نطاق مزيف مخفي داخل نطاق فرعي',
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
      'feat.f6t': 'درع الروابط والمشاركة و WHOIS / SSL',
      'feat.f6b':
        'يستخرج الروابط من الرسائل تلقائياً، ويوفر درع الروابط قبل الفتح مع اختصارات اختيارية لـ WHOIS و SSL و VirusTotal.',
      'scr.kicker': 'واجهة التطبيق',
      'scr.title': 'تجربة Android و iOS',
      'scr.sub':
        'تصميم فاخر بوضع ليلي ونهاري. اضغط على أي شاشة لعرضها بدقة Ultra HD كاملة.',
      'scr.zoom': 'تكبير HD',
      'lb.prev': 'السابق →',
      'lb.close': 'إغلاق (ESC)',
      'lb.next': '← التالي',
      'dl.kicker': 'جاهز لأجهزة Android و iOS',
      'dl.title': 'حمّل TrueURL',
      'dl.sub':
        'الحماية الأساسية مجانية 100% وخالية من الإعلانات دائماً. ستتفعّل روابط المتاجر الرسمية هنا فور اعتماد النشر.',
      'dl.status': 'قيد المراجعة • قريباً',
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
      { slug: '1-hero', title: '1. Tıklamadan Önce Gerçek Linki Gör', desc: '%100 reklamsız & çevrimdışı 8 katmanlı tehdit motoru ve SMS/WhatsApp link ayıklama.' },
      { slug: '2-safe', title: '2. 3 Seviyede Anında Karar', desc: 'Güvenli (0/100), Dikkat (56/100) ve Yüksek Risk (100/100) linkleri tek bakışta ayırın.' },
      { slug: '3-caution', title: '3. Tehlikeli Linkleri Hemen Fark Et', desc: 'Marka taklidi, Punycode sahte harfleri ve Base64 gizli phishing hedeflerini anında yakalar.' },
      { slug: '4-danger', title: '4. Koyu & Açık Tema • 5 Dil', desc: 'WHOIS, SSL, URL entropisi ve göz yormayan Koyu/Açık tema desteği (TR/EN/DE/ES/AR).' },
      { slug: '5-intel', title: '5. Neden TrueURL? %100 Reklamsız!', desc: 'Sıfır pop-up, sıfır takip, uçak modunda bile tam hızda çalışan ücretsiz temel koruma.' },
      { slug: '6-privacy', title: '6. Verilerin Sadece Telefonunda Kalır', desc: 'Sıfır sunucu, yerel geçmiş, gizli mod ve tek dokunuşla silme — gizlilik garantisi.' },
    ],
    en: [
      { slug: '1-hero', title: '1. Before You Tap, See the Real Link', desc: '100% ad-free & offline 8-layer threat engine with automatic SMS/WhatsApp extraction.' },
      { slug: '2-safe', title: '2. 3 Clear Levels, Instant Verdict', desc: 'Separate Safe (0/100), Caution (56/100), and High-Risk (100/100) links in a single glance.' },
      { slug: '3-caution', title: '3. Spot Dangerous Links in One Second', desc: 'Catches brand impersonation, Punycode homographs, and Base64 encoded phishing traps.' },
      { slug: '4-danger', title: '4. Dual Themes • 5 Native Languages', desc: 'WHOIS, SSL, URL entropy, plus sleek Dark & Light themes in TR, EN, DE, ES, and AR.' },
      { slug: '5-intel', title: '5. Why TrueURL? 100% Ad-Free!', desc: 'Zero pop-ups, zero tracking SDKs, and millisecond offline scanning that stays free.' },
      { slug: '6-privacy', title: '6. Your Data Stays Only on Your Phone', desc: 'Zero servers, local incognito history, and one-tap wipe — built strictly for privacy.' },
    ],
    de: [
      { slug: '1-hero', title: '1. Vor jedem Klick echte Links sehen', desc: '100 % werbefreie 8-Stufen-Offline-Engine mit automatischem SMS-/WhatsApp-Extraktor.' },
      { slug: '2-safe', title: '2. 3 klare Stufen, sofortiges Urteil', desc: 'Sicher (0/100), Vorsicht (56/100) und Hohes Risiko (100/100) auf einen Blick.' },
      { slug: '3-caution', title: '3. Gefährliche Links sofort erkennen', desc: 'Entlarvt Markenimitation, Punycode-Täuschung und Base64-Phishing-Ziele lokal.' },
      { slug: '4-danger', title: '4. Zwei Designs • 5 echte Sprachen', desc: 'WHOIS, SSL, URL-Entropie sowie Dunkel- & Hellmodus auf DE, EN, TR, ES & AR.' },
      { slug: '5-intel', title: '5. Warum TrueURL? 100 % Werbefrei!', desc: 'Keine Pop-ups, keine Tracker — blitzschneller Offline-Schutz dauerhaft kostenlos.' },
      { slug: '6-privacy', title: '6. Deine Daten bleiben auf deinem Handy', desc: 'Keine Server, lokaler Inkognito-Verlauf und Ein-Tipp-Löschung für vollen Datenschutz.' },
    ],
    es: [
      { slug: '1-hero', title: '1. Antes de tocar, mira el enlace real', desc: 'Motor offline de 8 capas 100 % sin anuncios con extracción automática en SMS y WhatsApp.' },
      { slug: '2-safe', title: '2. 3 niveles claros, decisión al instante', desc: 'Distingue enlaces Seguros (0/100), Alerta (56/100) y Peligro (100/100) de un vistazo.' },
      { slug: '3-caution', title: '3. Detecta enlaces falsos en un segundo', desc: 'Expone suplantación de marcas, homógrafos Punycode y redirecciones Base64 ocultas.' },
      { slug: '4-danger', title: '4. Dos temas • 5 idiomas nativos', desc: 'WHOIS, SSL, entropía URL y modo Oscuro/Claro en ES, EN, TR, DE y AR.' },
      { slug: '5-intel', title: '5. ¿Por qué TrueURL? ¡100 % Sin Anuncios!', desc: 'Cero publicidad molesta, cero rastreadores y protección base gratuita para siempre.' },
      { slug: '6-privacy', title: '6. Tus datos solo en tu teléfono', desc: 'Cero servidores, historial local incógnito y borrado en un toque — privacidad real.' },
    ],
    ar: [
      { slug: '1-hero', title: '1. قبل أن تنقر، اكشف الرابط الحقيقي', desc: 'محرك محلي من 8 طبقات بدون إنترنت وبلا إعلانات مع استخراج تلقائي من SMS وواتساب.' },
      { slug: '2-safe', title: '2. 3 مستويات واضحة، قرار في ثانية', desc: 'ميّز الروابط الآمنة (0/100) والمشبوهة (56/100) والخطرة (100/100) من أول نظرة.' },
      { slug: '3-caution', title: '3. اكتشف الروابط الخطرة فوراً', desc: 'يكشف انتحال البنوك وأحرف Punycode المخادعة ووجهات Base64 المشفرة قبل الفتح.' },
      { slug: '4-danger', title: '4. مظهران أنيقان • 5 لغات كاملة', desc: 'تحليل WHOIS و SSL وإنتروبيا الرابط بمظهر داكن وفاتح بـ 5 لغات عالمية.' },
      { slug: '5-intel', title: '5. لماذا TrueURL؟ 100% بدون إعلانات!', desc: 'لا نوافذ مزعجة ولا أدوات تتبع — حماية أساسية مجانية تعمل حتى في وضع الطيران.' },
      { slug: '6-privacy', title: '6. بياناتك داخل هاتفك فقط', desc: 'صفر خوادم، سجل محلي ووضع خفي، ومسح بلمسة واحدة — صُمّم لخصوصيتك.' },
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
