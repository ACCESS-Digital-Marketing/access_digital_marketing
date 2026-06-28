// ========== XSS PROTECTION ==========
function sanitizeInput(str) {
    if (typeof str !== 'string') return '';
    return str.replace(/[<>'"&]/g, function(c) {
        switch(c) {
            case '<': return '&lt;';
            case '>': return '&gt;';
            case "'": return '&#39;';
            case '"': return '&quot;';
            case '&': return '&amp;';
            default: return c;
        }
    });
}

function sanitizeURLParams() {
    var params = new URLSearchParams(window.location.search);
    var sanitized = false;
    params.forEach(function(value, key) {
        var clean = value.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
        clean = clean.replace(/javascript:/gi, '');
        clean = clean.replace(/on\w+\s*=/gi, '');
        clean = clean.replace(/data:text\/html/gi, '');
        if (clean !== value) {
            params.set(key, clean);
            sanitized = true;
        }
    });
    if (sanitized) {
        var newURL = window.location.pathname + (params.toString() ? '?' + params.toString() : '') + window.location.hash;
        window.history.replaceState({}, '', newURL);
    }
}

function initXSSProtection() {
    sanitizeURLParams();
    document.addEventListener('DOMContentLoaded', function() {
        var inputs = document.querySelectorAll('input, textarea');
        inputs.forEach(function(input) {
            input.addEventListener('input', function() {
                this.value = this.value.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
                this.value = this.value.replace(/javascript:/gi, '');
                this.value = this.value.replace(/on\w+\s*=/gi, '');
            });
        });
        var forms = document.querySelectorAll('form');
        forms.forEach(function(form) {
            form.addEventListener('submit', function(e) {
                var formInputs = this.querySelectorAll('input, textarea');
                formInputs.forEach(function(input) {
                    input.value = input.value.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
                    input.value = input.value.replace(/javascript:/gi, '');
                    input.value = input.value.replace(/on\w+\s*=/gi, '');
                });
            });
        });
    });
}

initXSSProtection();
function initDarkMode() {
    const saved = localStorage.getItem('theme');
    if (saved === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
    }
    const toggle = document.querySelector('.dark-toggle');
    if (toggle) {
        toggle.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('theme', next);
        });
    }
}

// ========== TRANSLATIONS ==========
var translations = {
    ar: {
        // Nav
        'nav-home': 'الرئيسية',
        'nav-about': 'من نحن',
        'nav-services': 'خدماتنا',
        'nav-scanner': 'فحص المواقع',
        'nav-cybermap': 'خريطة الهجمات',
        'nav-contact': 'تواصل معنا',
        'nav-hire': 'اعملنا',
        'sidebar-services-sub': 'خدماتنا',
        'sub-advertising': 'الإعلانات',
        'sub-graphic': 'التصميم الجرافيك',
        'sub-video': 'مونتاج الفيديوهات',
        'sub-seo': 'تحسين محركات البحث',
        'sub-web': 'تصميم وتطوير المواقع',
        'sub-cyber': 'السيبر سيكوريتي',
        // Footer
        'footer-brand-desc': 'شريكك الموثوق في التحول الرقمي وتحقيق النمو المستدام لعملك.',
        'footer-brand-desc-short': 'شريكك الموثوق في التحول الرقمي.',
        'footer-quick-links': 'روابط سريعة',
        'footer-contact': 'تواصل معنا',
        'footer-rights': 'جميع الحقوق محفوظة.',
        // Index
        'hero-title-1': 'نحوّل أفكارك إلى',
        'hero-title-2': 'رقمية مؤثرة',
        'hero-desc': 'شركة Access Digital Marketing متخصصة في تقديم حلول تسويقية متكاملة تشمل الإعلانات، التصميم، تطوير المواقع، وأمن المعلومات.',
        'hero-btn-contact': 'تواصل معنا',
        'hero-btn-services': 'استكشف خدماتنا',
        'section-services-title': 'خدماتنا',
        'section-services-desc': 'نقدم مجموعة متكاملة من الخدمات الرقمية لتلبية جميع احتياجات عملك',
        'svc-ads-title': 'الإعلانات',
        'svc-ads-desc': 'نصمم حملات إعلانية مستهدفة تحقق أقصى عائد على الاستثمار عبر جميع المنصات الرقمية.',
        'svc-design-title': 'التصميم الجرافيك',
        'svc-design-desc': 'نبتكر تصاميم بصرية جذابة تعكس هوية علامتك التجارية وتميّزك عن المنافسين.',
        'svc-video-title': 'مونتاج الفيديوهات',
        'svc-video-desc': 'ننتج ومونتاج فيديوهات احترافية تجذب الجمهور وتزيد من التفاعل مع محتواك.',
        'svc-seo-title': 'تحسين محركات البحث',
        'svc-seo-desc': 'نحسّن ترتيب موقعك في نتائج البحث لجذب زيارات عضوية مستمرة وزيادة الوعي بعلامتك.',
        'svc-web-title': 'تصميم وتطوير المواقع',
        'svc-web-desc': 'نطور مواقع إلكترونية متجاوبة وسريعة تقدم تجربة مستخدم مميزة لعملائك.',
        'svc-cyber-title': 'Cyber Security',
        'svc-cyber-desc': 'نكشف الثغرات ونقفلها بأحدث تقنيات الأمان. اختبار اختراق، تحليل تهديدات، وحماية شاملة لأنظمتك.',
        'btn-more': 'المزيد',
        // About
        'about-title': 'من نحن | Access Digital Marketing',
        'about-p1': 'نحن في Access Digital Marketing نؤمن بالقوة التحولية للتسويق الرقمي. تأسست الشركة بهدف تقديم حلول تسويقية مبتكرة تساعد الشركات على النمو والازدهار في العصر الرقمي.',
        'about-p2': 'فريقنا من المحترفين يمتلك خبرة واسعة في جميع جوانب التسويق الرقمي، من تخطيط الحملات الإعلانية إلى تصميم المواقع وتطويرها وحماية البيانات.',
        'stat-clients': 'عميل سعيد',
        'stat-projects': 'مشروع منجز',
        'stat-years': 'سنوات خبرة',
        'stat-team': 'محترف في الفريق',
        'about-vision-title': 'رؤيتنا',
        'about-vision-desc': 'أن نكون الشريك الرقمي الأول للشركات في المنطقة العربية من خلال تقديم حلول مبتكرة تحقق نتائج ملموسة.',
        // Services page
        'services-page-title': 'خدماتنا | Access Digital Marketing',
        'services-page-desc': 'نقدم مجموعة متكاملة من الخدمات الرقمية لتلبية جميع احتياجات عملك',
        // Contact
        'contact-title': 'تواصل معنا | Access Digital Marketing',
        'contact-desc': 'يسعدنا التواصل معك ومساعدتك في تحقيق أهدافك الرقمية',
        'contact-name': 'الاسم الكامل',
        'contact-name-ph': 'أدخل اسمك',
        'contact-email': 'البريد الإلكتروني',
        'contact-phone': 'رقم الهاتف',
        'contact-service': 'الخدمة المطلوبة',
        'contact-service-opt': 'اختر الخدمة',
        'contact-msg': 'الرسالة',
        'contact-msg-ph': 'اكتب رسالتك هنا...',
        'contact-send': 'إرسال الرسالة',
        'contact-address': 'العنوان',
        'contact-address-val': 'القاهرة، مصر - شارع التحرير',
        'contact-phone-title': 'الهاتف',
        'contact-email-title': 'البريد الإلكتروني',
        'contact-hours': 'ساعات العمل',
        'contact-hours-val': 'الأحد - الخميس: 9 صباحاً - 6 مساءً',
        // Scanner
        'scanner-title': 'فحص المواقع | Access Digital Marketing',
        'scanner-desc': 'نقدم خدمة فحص شاملة لموقعك الإلكتروني لاكتشاف أي مشاكل أمنية أو تقنية قد تؤثر على أداء موقعك وترتيبه في محركات البحث. نستخدم أحدث الأدوات والتقنيات لفحص الموقع من جميع الجوانب.',
        'scanner-main-title': 'فحص المواقع الشامل',
        'scanner-subtitle': 'تحليل أمني + SEO + بيانات الموقع + نسبة الظهور',
        'scanner-placeholder': 'https://example.com',
        'scanner-btn': 'ابدأ الفحص',
        'scanner-loading': 'جاري التهيئة...',
        'scanner-feature1-title': 'فحص أمني شامل',
        'scanner-feature1-desc': 'نفحص الموقع للكشف عن الثغرات الأمنية والتهديدات المحتملة ونقدم توصيات للحماية.',
        'scanner-feature2-title': 'تحليل الأداء',
        'scanner-feature2-desc': 'نقيس سرعة تحميل الموقع وأداءه ونقدم تحسينات لتحسين تجربة المستخدم.',
        'scanner-feature3-title': 'تقرير مفصل',
        'scanner-feature3-desc': 'نقدم تقريراً شاملاً بالنتائج والتوصيات لتحسين أداء موقعك.',
        // Cybermap
        'cybermap-title': 'خريطة الهجمات السيبرانية',
        'cybermap-total': 'إجمالي الهجمات',
        'cybermap-targets': 'الدول الأكثر هدفاً',
        // Service detail common
        'sd-ads-title': 'الإعلانات الرقمية | Access Digital Marketing',
        'sd-ads-desc': 'نقدم حلول إعلانية متكاملة تشمل إدارة الحملات على منصات Google Ads وFacebook وInstagram وTikTok. نخطط وننفذ حملات إعلانية مستهدفة تحقق أقصى عائد على الاستثمار ونقدم تحليلات أداء مستمرة لتحسين النتائج.',
        'sd-ads-f1-title': 'تحليل البيانات',
        'sd-ads-f1-desc': 'نحلل بيانات السوق والمنافسين لوضع استراتيجية إعلانية فعّالة.',
        'sd-ads-f2-title': 'استهداف دقيق',
        'sd-ads-f2-desc': 'نحدد الجمهور المستهدف بدقة لضمان وصول إعلاناتك للأشخاص المناسبين.',
        'sd-ads-f3-title': 'عائد الاستثمار',
        'sd-ads-f3-desc': 'نراقب ونحسّن الحملات باستمرار لتحقيق أعلى عائد ممكن.',
        'sd-cyber-title': 'Cyber Security | Access Digital Marketing',
        'sd-cyber-desc': 'نقف وراء حماية بياناتك ومعلوماتك من التهديدات الإلكترونية بأحدث تقنيات الأمان والمراقبة. نكشف الثغرات ونقفلها قبل أن يستغلها المهاجمون.',
        'sd-cyber-f1-title': 'اكتشاف الثغرات',
        'sd-cyber-f1-desc': 'نكشف الثغرات الأمنية في أنظمتك ومواقعك قبل أن يكتشفها المهاجمون.',
        'sd-cyber-f2-title': 'نقفل الثغرات',
        'sd-cyber-f2-desc': 'نقدم حلول إصلاح فورية وشاملة لسد كل الثغرات المكتشفة.',
        'sd-cyber-f3-title': 'حماية مستمرة',
        'sd-cyber-f3-desc': 'مراقبة مستمرة 24/7 للتأكد من عدم عودة أي تهديدات.',
    },
    en: {
        'nav-home': 'Home',
        'nav-about': 'About Us',
        'nav-services': 'Services',
        'nav-scanner': 'Website Scanner',
        'nav-cybermap': 'Cyber Attack Map',
        'nav-contact': 'Contact Us',
        'nav-hire': 'Hire Us',
        'sidebar-services-sub': 'Services',
        'sub-advertising': 'Advertising',
        'sub-graphic': 'Graphic Design',
        'sub-video': 'Video Editing',
        'sub-seo': 'SEO',
        'sub-web': 'Web Development',
        'sub-cyber': 'Cyber Security',
        'footer-brand-desc': 'Your trusted partner in digital transformation and achieving sustainable growth for your business.',
        'footer-brand-desc-short': 'Your trusted partner in digital transformation.',
        'footer-quick-links': 'Quick Links',
        'footer-contact': 'Contact Us',
        'footer-rights': 'All Rights Reserved.',
        'hero-title-1': 'We turn your ideas into',
        'hero-title-2': 'Impactful Digital',
        'hero-desc': 'Access Digital Marketing specializes in providing integrated marketing solutions including advertising, design, web development, and information security.',
        'hero-btn-contact': 'Contact Us',
        'hero-btn-services': 'Explore Our Services',
        'section-services-title': 'Our Services',
        'section-services-desc': 'We provide a comprehensive range of digital services to meet all your business needs',
        'svc-ads-title': 'Advertising',
        'svc-ads-desc': 'We design targeted ad campaigns that maximize ROI across all digital platforms.',
        'svc-design-title': 'Graphic Design',
        'svc-design-desc': 'We create attractive visual designs that reflect your brand identity and set you apart from competitors.',
        'svc-video-title': 'Video Editing',
        'svc-video-desc': 'We produce and edit professional videos that attract audiences and increase engagement with your content.',
        'svc-seo-title': 'Search Engine Optimization',
        'svc-seo-desc': 'We improve your website ranking in search results to attract organic traffic and increase brand awareness.',
        'svc-web-title': 'Web Design & Development',
        'svc-web-desc': 'We develop responsive, fast websites that deliver a distinguished user experience for your customers.',
        'svc-cyber-title': 'Cyber Security',
        'svc-cyber-desc': 'We detect and fix vulnerabilities with the latest security technologies. Penetration testing, threat analysis, and comprehensive protection for your systems.',
        'btn-more': 'More',
        'about-title': 'About Us | Access Digital Marketing',
        'about-p1': 'At Access Digital Marketing, we believe in the transformative power of digital marketing. The company was founded to provide innovative marketing solutions that help businesses grow and thrive in the digital age.',
        'about-p2': 'Our team of professionals has extensive experience in all aspects of digital marketing, from planning advertising campaigns to designing and developing websites and protecting data.',
        'stat-clients': 'Happy Clients',
        'stat-projects': 'Projects Completed',
        'stat-years': 'Years Experience',
        'stat-team': 'Professionals in Team',
        'about-vision-title': 'Our Vision',
        'about-vision-desc': 'To be the leading digital partner for companies in the Arab region by providing innovative solutions that deliver tangible results.',
        'services-page-title': 'Our Services | Access Digital Marketing',
        'services-page-desc': 'We provide a comprehensive range of digital services to meet all your business needs',
        'contact-title': 'Contact Us | Access Digital Marketing',
        'contact-desc': 'We are happy to hear from you and help you achieve your digital goals',
        'contact-name': 'Full Name',
        'contact-name-ph': 'Enter your name',
        'contact-email': 'Email',
        'contact-phone': 'Phone Number',
        'contact-service': 'Required Service',
        'contact-service-opt': 'Choose a service',
        'contact-msg': 'Message',
        'contact-msg-ph': 'Write your message here...',
        'contact-send': 'Send Message',
        'contact-address': 'Address',
        'contact-address-val': 'Cairo, Egypt - Tahrir Street',
        'contact-phone-title': 'Phone',
        'contact-email-title': 'Email',
        'contact-hours': 'Working Hours',
        'contact-hours-val': 'Sunday - Thursday: 9 AM - 6 PM',
        'scanner-title': 'Website Scanner | Access Digital Marketing',
        'scanner-desc': 'We provide a comprehensive scanning service for your website to discover any security or technical issues that may affect your site performance and search engine ranking.',
        'scanner-main-title': 'Comprehensive Website Scanner',
        'scanner-subtitle': 'Security + SEO + Website Data + Visibility Score',
        'scanner-placeholder': 'https://example.com',
        'scanner-btn': 'Start Scan',
        'scanner-loading': 'Initializing...',
        'scanner-feature1-title': 'Comprehensive Security Scan',
        'scanner-feature1-desc': 'We scan the website to discover security vulnerabilities and potential threats and provide protection recommendations.',
        'scanner-feature2-title': 'Performance Analysis',
        'scanner-feature2-desc': 'We measure website loading speed and performance and provide improvements to enhance user experience.',
        'scanner-feature3-title': 'Detailed Report',
        'scanner-feature3-desc': 'We provide a comprehensive report with results and recommendations to improve your website performance.',
        'cybermap-title': 'Cyber Attack Map',
        'cybermap-total': 'Total Attacks',
        'cybermap-targets': 'Most Targeted Countries',
        'sd-ads-title': 'Digital Advertising | Access Digital Marketing',
        'sd-ads-desc': 'We provide integrated advertising solutions including campaign management on Google Ads, Facebook, Instagram, and TikTok platforms.',
        'sd-ads-f1-title': 'Data Analysis',
        'sd-ads-f1-desc': 'We analyze market and competitor data to develop an effective advertising strategy.',
        'sd-ads-f2-title': 'Precise Targeting',
        'sd-ads-f2-desc': 'We accurately identify the target audience to ensure your ads reach the right people.',
        'sd-ads-f3-title': 'Return on Investment',
        'sd-ads-f3-desc': 'We monitor and optimize campaigns continuously to achieve the highest possible return.',
        'sd-cyber-title': 'Cyber Security | Access Digital Marketing',
        'sd-cyber-desc': 'We protect your data and information from electronic threats with the latest security and monitoring technologies.',
        'sd-cyber-f1-title': 'Vulnerability Detection',
        'sd-cyber-f1-desc': 'We discover security vulnerabilities in your systems and websites before attackers find them.',
        'sd-cyber-f2-title': 'Fixing Vulnerabilities',
        'sd-cyber-f2-desc': 'We provide immediate and comprehensive repair solutions to close all discovered vulnerabilities.',
        'sd-cyber-f3-title': 'Continuous Protection',
        'sd-cyber-f3-desc': '24/7 continuous monitoring to ensure no threats return.',
    },
    it: {
        'nav-home': 'Home',
        'nav-about': 'Chi Siamo',
        'nav-services': 'Servizi',
        'nav-scanner': 'Scanner Web',
        'nav-cybermap': 'Mappa Attacchi',
        'nav-contact': 'Contattaci',
        'nav-hire': 'Assumici',
        'sidebar-services-sub': 'Servizi',
        'sub-advertising': 'Pubblicità',
        'sub-graphic': 'Grafica',
        'sub-video': 'Editing Video',
        'sub-seo': 'SEO',
        'sub-web': 'Sviluppo Web',
        'sub-cyber': 'Cyber Security',
        'footer-brand-desc': 'Il tuo partner affidabile nella trasformazione digitale e nella crescita sostenibile del tuo business.',
        'footer-brand-desc-short': 'Il tuo partner affidabile nella trasformazione digitale.',
        'footer-quick-links': 'Link Utili',
        'footer-contact': 'Contattaci',
        'footer-rights': 'Tutti i diritti riservati.',
        'hero-title-1': 'Trasformiamo le tue idee in',
        'hero-title-2': 'Digitale Impattante',
        'hero-desc': 'Access Digital Marketing è specializzata in soluzioni di marketing integrate tra cui pubblicità, design, sviluppo web e sicurezza informatica.',
        'hero-btn-contact': 'Contattaci',
        'hero-btn-services': 'Esplora i Nostri Servizi',
        'section-services-title': 'I Nostri Servizi',
        'section-services-desc': 'Offriamo una gamma completa di servizi digitali per soddisfare tutte le esigenze della tua attività',
        'svc-ads-title': 'Pubblicità',
        'svc-ads-desc': 'Progettiamo campagne pubblicitarie mirate per massimizzare il ROI su tutte le piattaforme digitali.',
        'svc-design-title': 'Grafica',
        'svc-design-desc': 'Creiamo design visivi accattivanti che riflettono l\'identità del tuo brand.',
        'svc-video-title': 'Editing Video',
        'svc-video-desc': 'Produciamo e montiamo video professionali che attirano il pubblico.',
        'svc-seo-title': 'Ottimizzazione Motori di Ricerca',
        'svc-seo-desc': 'Miglioriamo il posizionamento del tuo sito nei risultati di ricerca.',
        'svc-web-title': 'Design e Sviluppo Web',
        'svc-web-desc': 'Sviluppiamo siti web responsive e veloci con un\'ottima esperienza utente.',
        'svc-cyber-title': 'Cyber Security',
        'svc-cyber-desc': 'Rileviamo e correggiamo le vulnerabilità con le ultime tecnologie di sicurezza.',
        'btn-more': 'Scopri',
        'about-title': 'Chi Siamo | Access Digital Marketing',
        'about-p1': 'In Access Digital Marketing crediamo nel potere trasformativo del marketing digitale.',
        'about-p2': 'Il nostro team di professionisti possiede un\'ampia esperienza in tutti gli aspetti del marketing digitale.',
        'stat-clients': 'Clienti Soddisfatti',
        'stat-projects': 'Progetti Completati',
        'stat-years': 'Anni di Esperienza',
        'stat-team': 'Professionisti nel Team',
        'about-vision-title': 'La Nostra Visione',
        'about-vision-desc': 'Essere il partner digitale leader per le aziende nella regione araba.',
        'services-page-title': 'I Nostri Servizi | Access Digital Marketing',
        'services-page-desc': 'Offriamo una gamma completa di servizi digitali per soddisfare tutte le esigenze della tua attività',
        'contact-title': 'Contattaci | Access Digital Marketing',
        'contact-desc': 'Siamo felici di sentirti e aiutarti a raggiungere i tuoi obiettivi digitali',
        'contact-name': 'Nome Completo',
        'contact-name-ph': 'Inserisci il tuo nome',
        'contact-email': 'Email',
        'contact-phone': 'Numero di Telefono',
        'contact-service': 'Servizio Richiesto',
        'contact-service-opt': 'Scegli un servizio',
        'contact-msg': 'Messaggio',
        'contact-msg-ph': 'Scrivi il tuo messaggio qui...',
        'contact-send': 'Invia Messaggio',
        'contact-address': 'Indirizzo',
        'contact-address-val': 'Il Cairo, Egitto - Via Tahrir',
        'contact-phone-title': 'Telefono',
        'contact-email-title': 'Email',
        'contact-hours': 'Orari di Lavoro',
        'contact-hours-val': 'Domenica - Giovedì: 9:00 - 18:00',
        'scanner-title': 'Scanner Web | Access Digital Marketing',
        'scanner-desc': 'Offriamo un servizio di scansione completo per il tuo sito web.',
        'scanner-main-title': 'Scanner Web Completo',
        'scanner-subtitle': 'Sicurezza + SEO + Dati Sito + Punteggio Visibilità',
        'scanner-placeholder': 'https://example.com',
        'scanner-btn': 'Avvia Scansione',
        'scanner-loading': 'Inizializzazione...',
        'scanner-feature1-title': 'Scansione Sicurezza Completa',
        'scanner-feature1-desc': 'Scansioniamo il sito per scoprire vulnerabilità di sicurezza e potenziali minacce.',
        'scanner-feature2-title': 'Analisi Prestazioni',
        'scanner-feature2-desc': 'Misuriamo la velocità di caricamento e le prestazioni del sito.',
        'scanner-feature3-title': 'Report Dettagliato',
        'scanner-feature3-desc': 'Forniamo un report completo con risultati e raccomandazioni.',
        'cybermap-title': 'Mappa Attacchi Cyber',
        'cybermap-total': 'Attacchi Totali',
        'cybermap-targets': 'Paesi Più Colpiti',
        'sd-ads-title': 'Pubblicità Digitale | Access Digital Marketing',
        'sd-ads-desc': 'Forniamo soluzioni pubblicitarie integrate inclusa la gestione delle campagne su Google Ads, Facebook, Instagram e TikTok.',
        'sd-ads-f1-title': 'Analisi Dati',
        'sd-ads-f1-desc': 'Analizziamo i dati di mercato e dei concorrenti per sviluppare una strategia pubblicitaria efficace.',
        'sd-ads-f2-title': 'Targeting Preciso',
        'sd-ads-f2-desc': 'Identifichiamo con precisione il pubblico target per garantire che i tuoi annunci raggiungano le persone giuste.',
        'sd-ads-f3-title': 'Rendimento dell\'Investimento',
        'sd-ads-f3-desc': 'Monitoriamo e ottimizziamo le campagne continuamente per massimizzare il ritorno.',
        'sd-cyber-title': 'Cyber Security | Access Digital Marketing',
        'sd-cyber-desc': 'Proteggiamo i tuoi dati e le tue informazioni dalle minacce elettroniche con le ultime tecnologie di sicurezza.',
        'sd-cyber-f1-title': 'Rilevamento Vulnerabilità',
        'sd-cyber-f1-desc': 'Scopriamo le vulnerabilità di sicurezza nei tuoi sistemi e siti web prima che gli attaccanti le trovino.',
        'sd-cyber-f2-title': 'Correzione Vulnerabilità',
        'sd-cyber-f2-desc': 'Forniamo soluzioni di riparazione immediate e complete per chiudere tutte le vulnerabilità scoperte.',
        'sd-cyber-f3-title': 'Protezione Continua',
        'sd-cyber-f3-desc': 'Monitoraggio continuo 24/7 per garantire che nessuna minaccia ritorni.',
    },
    de: {
        'nav-home': 'Startseite',
        'nav-about': 'Über Uns',
        'nav-services': 'Dienstleistungen',
        'nav-scanner': 'Website-Scanner',
        'nav-cybermap': 'Cyber-Angriffskarte',
        'nav-contact': 'Kontakt',
        'nav-hire': 'Einstellen',
        'sidebar-services-sub': 'Dienstleistungen',
        'sub-advertising': 'Werbung',
        'sub-graphic': 'Grafikdesign',
        'sub-video': 'Videobearbeitung',
        'sub-seo': 'SEO',
        'sub-web': 'Webentwicklung',
        'sub-cyber': 'Cyber Security',
        'footer-brand-desc': 'Ihr vertrauenswürdiger Partner für digitale Transformation und nachhaltiges Wachstum.',
        'footer-brand-desc-short': 'Ihr vertrauenswürdiger Partner für digitale Transformation.',
        'footer-quick-links': 'Schnelllinks',
        'footer-contact': 'Kontakt',
        'footer-rights': 'Alle Rechte vorbehalten.',
        'hero-title-1': 'Wir verwandeln Ihre Ideen in',
        'hero-title-2': 'Wirkungsvolles Digital',
        'hero-desc': 'Access Digital Marketing ist spezialisiert auf integrierte Marketinglösungen inklusive Werbung, Design, Webentwicklung und Informationssicherheit.',
        'hero-btn-contact': 'Kontakt',
        'hero-btn-services': 'Unsere Dienstleistungen',
        'section-services-title': 'Unsere Dienstleistungen',
        'section-services-desc': 'Wir bieten ein umfassendes Spektrum digitaler Dienstleistungen für alle Ihre Geschäftsbedürfnisse',
        'svc-ads-title': 'Werbung',
        'svc-ads-desc': 'Wir gestalten zielgerichtete Werbekampagnen für maximalen ROI auf allen digitalen Plattformen.',
        'svc-design-title': 'Grafikdesign',
        'svc-design-desc': 'Wir kreative visuelle Designs, die Ihre Markenidentität widerspiegeln.',
        'svc-video-title': 'Videobearbeitung',
        'svc-video-desc': 'Wir produzieren und bearbeiten professionelle Videos.',
        'svc-seo-title': 'Suchmaschinenoptimierung',
        'svc-seo-desc': 'Wir verbessern Ihr Website-Ranking in den Suchergebnissen.',
        'svc-web-title': 'Webdesign & Entwicklung',
        'svc-web-desc': 'Wir entwickeln responsive, schnelle Websites mit hervorragender Benutzererfahrung.',
        'svc-cyber-title': 'Cyber Security',
        'svc-cyber-desc': 'Wir erkennen und beheben Schwachstellen mit den neuesten Sicherheitstechnologien.',
        'btn-more': 'Mehr',
        'about-title': 'Über Uns | Access Digital Marketing',
        'about-p1': 'Bei Access Digital Marketing glauben wir an die transformative Kraft des Digitalmarketings.',
        'about-p2': 'Unser Team von Profis verfügt über umfangreiche Erfahrung in allen Bereichen des Digitalmarketings.',
        'stat-clients': 'Zufriedene Kunden',
        'stat-projects': 'Abgeschlossene Projekte',
        'stat-years': 'Jahre Erfahrung',
        'stat-team': 'Experten im Team',
        'about-vision-title': 'Unsere Vision',
        'about-vision-desc': 'Der führende digitale Partner für Unternehmen in der arabischen Region zu sein.',
        'services-page-title': 'Unsere Dienstleistungen | Access Digital Marketing',
        'services-page-desc': 'Wir bieten ein umfassendes Spektrum digitaler Dienstleistungen für alle Ihre Geschäftsbedürfnisse',
        'contact-title': 'Kontakt | Access Digital Marketing',
        'contact-desc': 'Wir freuenuns, von Ihnen zu hören und Ihnen bei der Erreichung Ihrer digitalen Ziele zu helfen',
        'contact-name': 'Vollständiger Name',
        'contact-name-ph': 'Name eingeben',
        'contact-email': 'E-Mail',
        'contact-phone': 'Telefonnummer',
        'contact-service': 'Gewünschter Service',
        'contact-service-opt': 'Service wählen',
        'contact-msg': 'Nachricht',
        'contact-msg-ph': 'Nachricht hier eingeben...',
        'contact-send': 'Nachricht Senden',
        'contact-address': 'Adresse',
        'contact-address-val': 'Kairo, Ägypten - Tahrir Straße',
        'contact-phone-title': 'Telefon',
        'contact-email-title': 'E-Mail',
        'contact-hours': 'Öffnungszeiten',
        'contact-hours-val': 'Sonntag - Donnerstag: 9:00 - 18:00',
        'scanner-title': 'Website-Scanner | Access Digital Marketing',
        'scanner-desc': 'Wir bieten einen umfassenden Scan-Service für Ihre Website.',
        'scanner-main-title': 'Umfassender Website-Scanner',
        'scanner-subtitle': 'Sicherheit + SEO + Website-Daten + Sichtbarkeits-Score',
        'scanner-placeholder': 'https://example.com',
        'scanner-btn': 'Scan Starten',
        'scanner-loading': 'Initialisierung...',
        'scanner-feature1-title': 'Umfassender Sicherheitsscan',
        'scanner-feature1-desc': 'Wir scannen die Website auf Sicherheitslücken und potenzielle Bedrohungen.',
        'scanner-feature2-title': 'Leistungsanalyse',
        'scanner-feature2-desc': 'Wir messen die Ladezeit und Leistung der Website.',
        'scanner-feature3-title': 'Detaillierter Bericht',
        'scanner-feature3-desc': 'Wir liefern einen umfassenden Bericht mit Ergebnissen und Empfehlungen.',
        'cybermap-title': 'Cyber-Angriffskarte',
        'cybermap-total': 'Gesamtangriffe',
        'cybermap-targets': 'Am stärksten angegriffene Länder',
        'sd-ads-title': 'Digitale Werbung | Access Digital Marketing',
        'sd-ads-desc': 'Wir bieten integrierte Werbelösungen inklusive Kampagnenverwaltung auf Google Ads, Facebook, Instagram und TikTok.',
        'sd-ads-f1-title': 'Datenanalyse',
        'sd-ads-f1-desc': 'Wir analysieren Markt- und Wettbewerbsdaten zur Entwicklung einer effektiven Werbestrategie.',
        'sd-ads-f2-title': 'Präzises Targeting',
        'sd-ads-f2-desc': 'Wir identifizieren die Zielgruppe genau, um sicherzustellen, dass Ihre Anzeigen die richtigen Personen erreichen.',
        'sd-ads-f3-title': 'Rendite',
        'sd-ads-f3-desc': 'Wir überwachen und optimieren Kampagnen kontinuierlich für maximale Rendite.',
        'sd-cyber-title': 'Cyber Security | Access Digital Marketing',
        'sd-cyber-desc': 'Wir schützen Ihre Daten und Informationen vor elektronischen Bedrohungen mit den neuesten Sicherheitstechnologien.',
        'sd-cyber-f1-title': 'Schwachstellenerkennung',
        'sd-cyber-f1-desc': 'Wir entdecken Sicherheitslücken in Ihren Systemen und Websites, bevor Angreifer sie finden.',
        'sd-cyber-f2-title': 'Schwachstellenbehebung',
        'sd-cyber-f2-desc': 'Wir bieten sofortige und umfassende Reparaturlösungen zur Schließung aller entdeckten Schwachstellen.',
        'sd-cyber-f3-title': 'Kontinuierlicher Schutz',
        'sd-cyber-f3-desc': '24/7 kontinuierliches Monitoring, um sicherzustellen, dass keine Bedrohungen zurückkehren.',
    },
    fr: {
        'nav-home': 'Accueil',
        'nav-about': 'À Propos',
        'nav-services': 'Services',
        'nav-scanner': 'Scanner Web',
        'nav-cybermap': 'Carte des Attaques',
        'nav-contact': 'Contactez-nous',
        'nav-hire': 'Embauchez-nous',
        'sidebar-services-sub': 'Services',
        'sub-advertising': 'Publicité',
        'sub-graphic': 'Design Graphique',
        'sub-video': 'Montage Vidéo',
        'sub-seo': 'SEO',
        'sub-web': 'Développement Web',
        'sub-cyber': 'Cyber Security',
        'footer-brand-desc': 'Votre partenaire de confiance en transformation numérique et croissance durable.',
        'footer-brand-desc-short': 'Votre partenaire de confiance en transformation numérique.',
        'footer-quick-links': 'Liens Rapides',
        'footer-contact': 'Contactez-nous',
        'footer-rights': 'Tous droits réservés.',
        'hero-title-1': 'Nous transformons vos idées en',
        'hero-title-2': 'Digital Impactant',
        'hero-desc': 'Access Digital Marketing est spécialisée dans les solutions marketing intégrées incluant la publicité, le design, le développement web et la sécurité informatique.',
        'hero-btn-contact': 'Contactez-nous',
        'hero-btn-services': 'Découvrir Nos Services',
        'section-services-title': 'Nos Services',
        'section-services-desc': 'Nous offrons une gamme complète de services numériques pour répondre à tous vos besoins',
        'svc-ads-title': 'Publicité',
        'svc-ads-desc': 'Nous concevons des campagnes publicitaires ciblées pour maximiser le ROI.',
        'svc-design-title': 'Design Graphique',
        'svc-design-desc': 'Nous créons des designs visuels attrayants qui reflètent votre identité de marque.',
        'svc-video-title': 'Montage Vidéo',
        'svc-video-desc': 'Nous produisons et montons des vidéos professionnelles.',
        'svc-seo-title': 'Optimisation SEO',
        'svc-seo-desc': 'Nous améliorons le classement de votre site dans les résultats de recherche.',
        'svc-web-title': 'Design & Développement Web',
        'svc-web-desc': 'Nous développons des sites web responsive et rapides.',
        'svc-cyber-title': 'Cyber Security',
        'svc-cyber-desc': 'Nous détectons et corrigeons les vulnérabilités avec les dernières technologies de sécurité.',
        'btn-more': 'Plus',
        'about-title': 'À Propos | Access Digital Marketing',
        'about-p1': 'Chez Access Digital Marketing, nous croyons au pouvoir transformateur du marketing numérique.',
        'about-p2': 'Notre équipe de professionnels possède une vaste expérience dans tous les aspects du marketing numérique.',
        'stat-clients': 'Clients Satisfaits',
        'stat-projects': 'Projets Réalisés',
        'stat-years': 'Ans d\'Expérience',
        'stat-team': 'Professionnels dans l\'Équipe',
        'about-vision-title': 'Notre Vision',
        'about-vision-desc': 'Être le partenaire numérique leader pour les entreprises de la région arabe.',
        'services-page-title': 'Nos Services | Access Digital Marketing',
        'services-page-desc': 'Nous offrons une gamme complète de services numériques pour répondre à tous vos besoins',
        'contact-title': 'Contactez-nous | Access Digital Marketing',
        'contact-desc': 'Nous sommes heureux de vous entendre et de vous aider à atteindre vos objectifs numériques',
        'contact-name': 'Nom Complet',
        'contact-name-ph': 'Entrez votre nom',
        'contact-email': 'Email',
        'contact-phone': 'Téléphone',
        'contact-service': 'Service Requis',
        'contact-service-opt': 'Choisir un service',
        'contact-msg': 'Message',
        'contact-msg-ph': 'Écrivez votre message ici...',
        'contact-send': 'Envoyer le Message',
        'contact-address': 'Adresse',
        'contact-address-val': 'Le Caire, Égypte - Rue Tahrir',
        'contact-phone-title': 'Téléphone',
        'contact-email-title': 'Email',
        'contact-hours': 'Heures d\'Ouverture',
        'contact-hours-val': 'Dimanche - Jeudi: 9h - 18h',
        'scanner-title': 'Scanner Web | Access Digital Marketing',
        'scanner-desc': 'Nous offrons un service de scan complet pour votre site web.',
        'scanner-main-title': 'Scanner Web Complet',
        'scanner-subtitle': 'Sécurité + SEO + Données du Site + Score de Visibilité',
        'scanner-placeholder': 'https://example.com',
        'scanner-btn': 'Lancer le Scan',
        'scanner-loading': 'Initialisation...',
        'scanner-feature1-title': 'Scan de Sécurité Complet',
        'scanner-feature1-desc': 'Nous scannons le site pour découvrir les vulnérabilités de sécurité.',
        'scanner-feature2-title': 'Analyse des Performances',
        'scanner-feature2-desc': 'Nous mesurons la vitesse de chargement et les performances du site.',
        'scanner-feature3-title': 'Rapport Détaillé',
        'scanner-feature3-desc': 'Nous fournissons un rapport complet avec les résultats et recommandations.',
        'cybermap-title': 'Carte des Attaques Cyber',
        'cybermap-total': 'Attaques Totales',
        'cybermap-targets': 'Pays les Plus Ciblés',
        'sd-ads-title': 'Publicité Numérique | Access Digital Marketing',
        'sd-ads-desc': 'Nous fournissons des solutions publicitaires intégrées incluant la gestion des campagnes sur Google Ads, Facebook, Instagram et TikTok.',
        'sd-ads-f1-title': 'Analyse des Données',
        'sd-ads-f1-desc': 'Nous analysons les données du marché et de la concurrence pour développer une stratégie publicitaire efficace.',
        'sd-ads-f2-title': 'Ciblage Précis',
        'sd-ads-f2-desc': 'Nous identifions précisément le public cible pour garantir que vos annonces atteignent les bonnes personnes.',
        'sd-ads-f3-title': 'Retour sur Investissement',
        'sd-ads-f3-desc': 'Nous surveillons et optimisons les campagnes en continu pour maximiser le retour.',
        'sd-cyber-title': 'Cyber Security | Access Digital Marketing',
        'sd-cyber-desc': 'Nous protégeons vos données et informations contre les menaces électroniques avec les dernières technologies de sécurité.',
        'sd-cyber-f1-title': 'Détection des Vulnérabilités',
        'sd-cyber-f1-desc': 'Nous découvrons les vulnérabilités de sécurité dans vos systèmes et sites web.',
        'sd-cyber-f2-title': 'Correction des Vulnérabilités',
        'sd-cyber-f2-desc': 'Nous fournissons des solutions de réparation immédiates et complètes.',
        'sd-cyber-f3-title': 'Protection Continue',
        'sd-cyber-f3-desc': 'Surveillance continue 24/7 pour garantir qu\'aucune menace ne revienne.',
    }
};

// ========== APPLY TRANSLATIONS ==========
function applyTranslations(lang) {
    var dict = translations[lang];
    if (!dict) return;

    // Set dir and lang
    var dir = (lang === 'ar') ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', lang);

    // Translate all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(function(el) {
        var key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                if (el.hasAttribute('placeholder')) {
                    el.setAttribute('placeholder', dict[key]);
                } else {
                    el.value = dict[key];
                }
            } else if (el.tagName === 'OPTION') {
                el.textContent = dict[key];
            } else {
                el.innerHTML = dict[key];
            }
        }
    });

    // Translate placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el) {
        var key = el.getAttribute('data-i18n-placeholder');
        if (dict[key] !== undefined) {
            el.setAttribute('placeholder', dict[key]);
        }
    });

    // Update document title
    var titleEl = document.querySelector('[data-i18n-title]');
    if (titleEl && dict[titleEl.getAttribute('data-i18n-title')]) {
        document.title = dict[titleEl.getAttribute('data-i18n-title')];
    }
}

// ========== LANGUAGE SWITCHER ==========
function initLangSwitcher() {
    var switcher = document.querySelector('.lang-switcher');
    if (!switcher) return;
    var btn = switcher.querySelector('.lang-btn');
    var options = switcher.querySelectorAll('.lang-option');

    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        switcher.classList.toggle('active');
    });

    options.forEach(function(opt) {
        opt.addEventListener('click', function() {
            var lang = opt.dataset.lang;
            localStorage.setItem('lang', lang);

            options.forEach(function(o) { o.classList.remove('active'); });
            opt.classList.add('active');
            btn.querySelector('.current-lang').textContent = opt.textContent.trim();
            switcher.classList.remove('active');

            applyTranslations(lang);
        });
    });

    document.addEventListener('click', function() { switcher.classList.remove('active'); });

    var savedLang = localStorage.getItem('lang') || 'ar';
    var savedOpt = switcher.querySelector('[data-lang="' + savedLang + '"]');
    if (savedOpt) {
        savedOpt.click();
    } else {
        applyTranslations(savedLang);
    }
}

// ========== HAMBURGER & SIDEBAR ==========
function initSidebar() {
    var hamburger = document.querySelector('.hamburger');
    var sidebar = document.querySelector('.sidebar');
    var overlay = document.querySelector('.sidebar-overlay');

    if (!hamburger || !sidebar || !overlay) return;

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : '';
    });

    overlay.addEventListener('click', function() {
        hamburger.classList.remove('active');
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    });

    document.querySelectorAll('.sidebar-nav .nav-link').forEach(function(link) {
        link.addEventListener('click', function(e) {
            var subMenu = link.nextElementSibling;
            if (subMenu && subMenu.classList.contains('sub-menu')) {
                e.preventDefault();
                link.classList.toggle('active');
                subMenu.classList.toggle('active');
            }
        });
    });
}

// ========== INIT ==========
document.addEventListener('DOMContentLoaded', function() {
    initDarkMode();
    initLangSwitcher();
    initSidebar();
});
