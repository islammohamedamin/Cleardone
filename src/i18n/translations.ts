export type Language = 'en' | 'ar';

interface NavbarTranslations {
    brand: string;
    bookNow: string;
    home: string;
    services: string;
    pricing: string;
    faq: string;
}

interface HeroTranslations {
    headline: string;
    subheadline: string;
    cta: string;
    trusted: string;
}

interface TitleDescItem {
    title: string;
    description: string;
}

interface SectionWithItems {
    sectionTag: string;
    title: string;
    subtitle: string;
    items: TitleDescItem[];
}

interface SolutionTranslations {
    sectionTag: string;
    title: string;
    subtitle: string;
    steps: TitleDescItem[];
    cta: string;
}

interface PricingPlan {
    name: string;
    startingFrom: string;
    unit: string;
    features: string[];
    popular: boolean;
}

interface PricingTranslations {
    sectionTag: string;
    title: string;
    subtitle: string;
    plans: PricingPlan[];
    currency: string;
    startingFrom: string;
    cta: string;
}

interface FAQItem {
    question: string;
    answer: string;
}

interface FAQTranslations {
    sectionTag: string;
    title: string;
    subtitle: string;
    items: FAQItem[];
}

interface FooterTranslations {
    finalCta: string;
    finalCtaSub: string;
    ctaButton: string;
    copyright: string;
    madeWith: string;
}

export interface TranslationKeys {
    navbar: NavbarTranslations;
    hero: HeroTranslations;
    problem: SectionWithItems;
    solution: SolutionTranslations;
    services: SectionWithItems;
    whyChoose: SectionWithItems;
    results: SectionWithItems;
    pricing: PricingTranslations;
    faq: FAQTranslations;
    footer: FooterTranslations;
    whatsappFloat: { tooltip: string };
}

export const translations: Record<Language, TranslationKeys> = {
    en: {
        navbar: {
            brand: 'Cleardone',
            bookNow: 'Book Now',
            home: 'Home',
            services: 'Services',
            pricing: 'Pricing',
            faq: 'FAQ',
        },
        hero: {
            headline: 'Your Home Deserves a Fresh Start',
            subheadline: 'Professional cleaning that transforms your space into a sanctuary of comfort and cleanliness. Let us handle the mess — you enjoy the rest.',
            cta: 'Book via WhatsApp',
            trusted: 'Trusted by 500+ happy homes',
        },
        problem: {
            sectionTag: 'The Struggle is Real',
            title: 'We Know How You Feel',
            subtitle: 'Life gets busy, and keeping your home spotless shouldn\'t add to your stress.',
            items: [
                {
                    title: 'Constant Stress',
                    description: 'Juggling work, family, and a never-ending to-do list leaves no energy for deep cleaning.',
                },
                {
                    title: 'Fatigue & Burnout',
                    description: 'Spending your weekends scrubbing floors instead of relaxing with your loved ones.',
                },
                {
                    title: 'Messy & Cluttered Home',
                    description: 'A disorganized space affects your mood, productivity, and overall well-being.',
                },
            ],
        },
        solution: {
            sectionTag: 'The Solution',
            title: 'Introducing the Home Reset Concept',
            subtitle: 'A complete transformation of your living space — not just cleaning, but a fresh start.',
            steps: [
                { title: 'Deep Assessment', description: 'We evaluate every corner of your home to create a custom plan.' },
                { title: 'Professional Deep Clean', description: 'Our trained team uses premium products and equipment.' },
                { title: 'Organization & Reset', description: 'Everything is arranged perfectly for maximum comfort.' },
                { title: 'Final Walkthrough', description: 'We ensure every detail meets our high standards.' },
            ],
            cta: 'Get Your Home Reset',
        },
        services: {
            sectionTag: 'What We Offer',
            title: 'Our Premium Services',
            subtitle: 'Comprehensive cleaning solutions tailored to your needs.',
            items: [
                { title: 'Regular Home Cleaning', description: 'Consistent weekly or bi-weekly cleaning to keep your home spotless.' },
                { title: 'Deep Cleaning', description: 'Thorough top-to-bottom cleaning for a complete home refresh.' },
                { title: 'Move-In/Move-Out Cleaning', description: 'Perfect for new beginnings or leaving your old place pristine.' },
                { title: 'Office Cleaning', description: 'Professional workspace cleaning for productive environments.' },
                { title: 'Post-Construction Cleaning', description: 'Remove dust, debris, and residue after renovations.' },
                { title: 'Carpet & Upholstery Cleaning', description: 'Restore your fabrics to their original freshness.' },
            ],
        },
        whyChoose: {
            sectionTag: 'Why Cleardone?',
            title: 'Why Families Trust Us',
            subtitle: 'We go above and beyond to deliver an exceptional experience.',
            items: [
                { title: 'Trained & Vetted Team', description: 'Background-checked professionals with extensive training.' },
                { title: 'Eco-Friendly Products', description: 'Safe for your family, pets, and the environment.' },
                { title: 'Satisfaction Guaranteed', description: 'Not happy? We\'ll re-clean for free within 24 hours.' },
                { title: 'Flexible Scheduling', description: 'Book at your convenience — morning, evening, or weekends.' },
                { title: 'Transparent Pricing', description: 'No hidden fees. What you see is what you pay.' },
                { title: 'Insured & Bonded', description: 'Full coverage for your peace of mind.' },
            ],
        },
        results: {
            sectionTag: 'The Transformation',
            title: 'What to Expect',
            subtitle: 'Experience the difference a professional clean makes.',
            items: [
                { title: 'Spotless Spaces', description: 'Every surface gleams, every corner is dust-free.' },
                { title: 'Fresh & Healthy Air', description: 'Reduced allergens and a naturally fresh atmosphere.' },
                { title: 'Organized Living', description: 'Everything in its place for a calm and orderly home.' },
                { title: 'More Free Time', description: 'Spend your time on what truly matters to you.' },
            ],
        },
        pricing: {
            sectionTag: 'Simple Pricing',
            title: 'Affordable Plans',
            subtitle: 'Quality cleaning that fits your budget. No hidden fees, ever.',
            plans: [
                { name: 'Regular Clean', startingFrom: '150', unit: '/session', features: ['Living areas', 'Kitchen basics', 'Bathroom refresh', 'Floor mopping'], popular: false },
                { name: 'Deep Clean', startingFrom: '350', unit: '/session', features: ['All regular clean tasks', 'Inside cabinets & appliances', 'Window cleaning', 'Detailed sanitization'], popular: true },
                { name: 'Home Reset', startingFrom: '600', unit: '/session', features: ['Complete deep clean', 'Organization & declutter', 'Carpet treatment', 'Full walkthrough guarantee'], popular: false },
            ],
            currency: 'SAR',
            startingFrom: 'Starting from',
            cta: 'Book This Plan',
        },
        faq: {
            sectionTag: 'Questions?',
            title: 'Frequently Asked Questions',
            subtitle: 'Everything you need to know before booking.',
            items: [
                { question: 'How do I book a cleaning?', answer: 'Simply click any WhatsApp button on this page. Send us your details and we\'ll confirm your booking within minutes.' },
                { question: 'What products do you use?', answer: 'We use eco-friendly, non-toxic cleaning products that are safe for children, pets, and allergy sufferers.' },
                { question: 'Do I need to be home during cleaning?', answer: 'No, many of our clients provide us access and go about their day. Your belongings are fully insured.' },
                { question: 'What if I\'m not satisfied?', answer: 'We offer a 100% satisfaction guarantee. If you\'re not happy, we\'ll re-clean the area within 24 hours at no extra cost.' },
                { question: 'Can I customize my cleaning plan?', answer: 'Absolutely! We can tailor our services to focus on specific areas or tasks based on your needs.' },
                { question: 'How far in advance should I book?', answer: 'We recommend booking 24-48 hours in advance, but we do our best to accommodate same-day requests.' },
            ],
        },
        footer: {
            finalCta: 'Ready for a Cleaner Home?',
            finalCtaSub: 'Book your first cleaning today and experience the Cleardone difference.',
            ctaButton: 'Chat on WhatsApp',
            copyright: '© 2026 Cleardone. All rights reserved.',
            madeWith: 'Made with ❤️ for cleaner homes',
        },
        whatsappFloat: {
            tooltip: 'Chat with us!',
        },
    },
    ar: {
        navbar: {
            brand: 'كليردون',
            bookNow: 'احجز الآن',
            home: 'الرئيسية',
            services: 'الخدمات',
            pricing: 'الأسعار',
            faq: 'أسئلة شائعة',
        },
        hero: {
            headline: 'منزلك يستحق بداية جديدة',
            subheadline: 'تنظيف احترافي يحوّل مساحتك إلى واحة من الراحة والنظافة. دعنا نتولى الأمر — واستمتع أنت براحتك.',
            cta: 'احجز عبر واتساب',
            trusted: 'موثوق من +500 عائلة سعيدة',
        },
        problem: {
            sectionTag: 'المعاناة حقيقية',
            title: 'نحن نفهم شعورك',
            subtitle: 'الحياة مشغولة، والحفاظ على نظافة المنزل لا يجب أن يزيد من ضغوطك.',
            items: [
                {
                    title: 'ضغط مستمر',
                    description: 'التوفيق بين العمل والعائلة وقائمة المهام التي لا تنتهي لا يترك طاقة للتنظيف العميق.',
                },
                {
                    title: 'إرهاق وإنهاك',
                    description: 'قضاء عطلة نهاية الأسبوع في تنظيف الأرضيات بدلاً من الاسترخاء مع أحبائك.',
                },
                {
                    title: 'منزل فوضوي ومزدحم',
                    description: 'المساحة غير المنظمة تؤثر على مزاجك وإنتاجيتك وصحتك النفسية.',
                },
            ],
        },
        solution: {
            sectionTag: 'الحل',
            title: 'مفهوم إعادة ضبط المنزل',
            subtitle: 'تحول كامل لمساحة معيشتك — ليس مجرد تنظيف، بل بداية جديدة.',
            steps: [
                { title: 'تقييم شامل', description: 'نقيّم كل زاوية في منزلك لوضع خطة مخصصة.' },
                { title: 'تنظيف عميق احترافي', description: 'فريقنا المدرب يستخدم منتجات ومعدات متميزة.' },
                { title: 'تنظيم وإعادة ترتيب', description: 'كل شيء يُرتب بعناية لأقصى درجات الراحة.' },
                { title: 'جولة تفقدية نهائية', description: 'نتأكد أن كل تفصيل يلبي معاييرنا العالية.' },
            ],
            cta: 'احصل على إعادة ضبط منزلك',
        },
        services: {
            sectionTag: 'ماذا نقدم',
            title: 'خدماتنا المتميزة',
            subtitle: 'حلول تنظيف شاملة مصممة لتلبية احتياجاتك.',
            items: [
                { title: 'تنظيف منزلي دوري', description: 'تنظيف أسبوعي أو نصف شهري منتظم للحفاظ على نظافة منزلك.' },
                { title: 'تنظيف عميق', description: 'تنظيف شامل من الأعلى إلى الأسفل لتجديد كامل للمنزل.' },
                { title: 'تنظيف الانتقال', description: 'مثالي للبدايات الجديدة أو ترك منزلك القديم نظيفاً.' },
                { title: 'تنظيف المكاتب', description: 'تنظيف احترافي لمساحات العمل من أجل بيئة منتجة.' },
                { title: 'تنظيف ما بعد البناء', description: 'إزالة الغبار والأنقاض والبقايا بعد التجديدات.' },
                { title: 'تنظيف السجاد والأثاث', description: 'استعد نضارة أقمشتك الأصلية.' },
            ],
        },
        whyChoose: {
            sectionTag: 'لماذا كليردون؟',
            title: 'لماذا تثق بنا العائلات',
            subtitle: 'نذهب إلى أبعد الحدود لتقديم تجربة استثنائية.',
            items: [
                { title: 'فريق مدرب وموثق', description: 'محترفون تم التحقق منهم بتدريب مكثف.' },
                { title: 'منتجات صديقة للبيئة', description: 'آمنة لعائلتك وحيواناتك الأليفة والبيئة.' },
                { title: 'ضمان الرضا', description: 'غير راضٍ؟ سنعيد التنظيف مجاناً خلال 24 ساعة.' },
                { title: 'مواعيد مرنة', description: 'احجز في الوقت المناسب لك — صباحاً أو مساءً أو عطلات.' },
                { title: 'أسعار شفافة', description: 'لا رسوم خفية. ما تراه هو ما تدفعه.' },
                { title: 'مؤمن ومضمون', description: 'تغطية كاملة لراحة بالك.' },
            ],
        },
        results: {
            sectionTag: 'التحول',
            title: 'ماذا تتوقع',
            subtitle: 'اختبر الفرق الذي يصنعه التنظيف الاحترافي.',
            items: [
                { title: 'مساحات نظيفة', description: 'كل سطح يلمع، كل زاوية خالية من الغبار.' },
                { title: 'هواء نقي وصحي', description: 'تقليل المواد المسببة للحساسية وأجواء منعشة طبيعياً.' },
                { title: 'حياة منظمة', description: 'كل شيء في مكانه لمنزل هادئ ومرتب.' },
                { title: 'وقت فراغ أكثر', description: 'اقضِ وقتك فيما يهمك حقاً.' },
            ],
        },
        pricing: {
            sectionTag: 'أسعار بسيطة',
            title: 'خطط بأسعار معقولة',
            subtitle: 'تنظيف عالي الجودة يناسب ميزانيتك. بدون رسوم خفية.',
            plans: [
                { name: 'تنظيف عادي', startingFrom: '150', unit: '/جلسة', features: ['غرف المعيشة', 'أساسيات المطبخ', 'تجديد الحمام', 'مسح الأرضيات'], popular: false },
                { name: 'تنظيف عميق', startingFrom: '350', unit: '/جلسة', features: ['جميع مهام التنظيف العادي', 'داخل الخزائن والأجهزة', 'تنظيف النوافذ', 'تعقيم تفصيلي'], popular: true },
                { name: 'إعادة ضبط المنزل', startingFrom: '600', unit: '/جلسة', features: ['تنظيف عميق كامل', 'تنظيم وترتيب', 'معالجة السجاد', 'ضمان جولة تفقدية كاملة'], popular: false },
            ],
            currency: 'ر.س',
            startingFrom: 'يبدأ من',
            cta: 'احجز هذه الخطة',
        },
        faq: {
            sectionTag: 'أسئلة؟',
            title: 'الأسئلة الشائعة',
            subtitle: 'كل ما تحتاج معرفته قبل الحجز.',
            items: [
                { question: 'كيف أحجز تنظيف؟', answer: 'ببساطة انقر على أي زر واتساب في هذه الصفحة. أرسل لنا تفاصيلك وسنؤكد حجزك خلال دقائق.' },
                { question: 'ما المنتجات التي تستخدمونها؟', answer: 'نستخدم منتجات تنظيف صديقة للبيئة وغير سامة وآمنة للأطفال والحيوانات الأليفة ومن يعانون من الحساسية.' },
                { question: 'هل يجب أن أكون في المنزل أثناء التنظيف؟', answer: 'لا، كثير من عملائنا يمنحوننا إمكانية الدخول ويذهبون لقضاء يومهم. ممتلكاتك مؤمنة بالكامل.' },
                { question: 'ماذا لو لم أكن راضياً؟', answer: 'نقدم ضمان رضا 100%. إذا لم تكن سعيداً، سنعيد تنظيف المنطقة خلال 24 ساعة بدون تكلفة إضافية.' },
                { question: 'هل يمكنني تخصيص خطة التنظيف؟', answer: 'بالتأكيد! يمكننا تخصيص خدماتنا للتركيز على مناطق أو مهام محددة بناءً على احتياجاتك.' },
                { question: 'كم من الوقت مسبقاً يجب أن أحجز؟', answer: 'نوصي بالحجز قبل 24-48 ساعة، لكننا نبذل قصارى جهدنا لتلبية طلبات نفس اليوم.' },
            ],
        },
        footer: {
            finalCta: 'مستعد لمنزل أنظف؟',
            finalCtaSub: 'احجز أول تنظيف لك اليوم واختبر فرق كليردون.',
            ctaButton: 'تواصل عبر واتساب',
            copyright: '© 2026 كليردون. جميع الحقوق محفوظة.',
            madeWith: 'صُنع بـ ❤️ لمنازل أنظف',
        },
        whatsappFloat: {
            tooltip: 'تواصل معنا!',
        },
    },
};
