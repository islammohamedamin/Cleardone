import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function FAQSection() {
    const { t } = useLanguage();
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="relative py-24 sm:py-32 overflow-hidden">
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background to-background" />

            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
                        {t.faq.sectionTag}
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
                        {t.faq.title}
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        {t.faq.subtitle}
                    </p>
                </div>

                {/* Accordion */}
                <div className="space-y-3">
                    {t.faq.items.map((item, i) => {
                        const isOpen = openIndex === i;
                        return (
                            <div
                                key={i}
                                className={`rounded-2xl border transition-all duration-300 ${isOpen
                                        ? 'bg-card border-primary/20 shadow-lg shadow-primary/5'
                                        : 'bg-card/50 border-border/50 hover:border-border'
                                    }`}
                            >
                                <button
                                    onClick={() => setOpenIndex(isOpen ? null : i)}
                                    className="w-full flex items-center justify-between px-6 py-5 text-start"
                                >
                                    <span className={`text-base font-semibold transition-colors ${isOpen ? 'text-primary' : 'text-foreground'}`}>
                                        {item.question}
                                    </span>
                                    <svg
                                        className={`w-5 h-5 flex-shrink-0 text-muted-foreground transition-transform duration-300 ms-4 ${isOpen ? 'rotate-180' : ''}`}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                    </svg>
                                </button>
                                <div
                                    className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-60 pb-5' : 'max-h-0'
                                        }`}
                                >
                                    <p className="px-6 text-sm text-muted-foreground leading-relaxed">
                                        {item.answer}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
