import { useLanguage } from '../contexts/LanguageContext';
import { getWhatsAppLink } from '../lib/whatsapp';

export default function PricingSection() {
    const { t } = useLanguage();

    return (
        <section id="pricing" className="relative py-24 sm:py-32 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-secondary/30 to-background" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
                        {t.pricing.sectionTag}
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
                        {t.pricing.title}
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        {t.pricing.subtitle}
                    </p>
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
                    {t.pricing.plans.map((plan, i) => (
                        <div
                            key={i}
                            className={`relative group p-8 rounded-3xl border transition-all duration-500 hover:-translate-y-1 ${plan.popular
                                    ? 'bg-gradient-to-b from-primary/5 to-card border-primary/30 shadow-xl shadow-primary/10 scale-[1.02]'
                                    : 'bg-card border-border/50 shadow-sm hover:shadow-xl hover:border-primary/20'
                                }`}
                        >
                            {/* Popular badge */}
                            {plan.popular && (
                                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground text-xs font-bold shadow-lg shadow-primary/25">
                                    ⭐ POPULAR
                                </div>
                            )}

                            {/* Plan Name */}
                            <h3 className="text-xl font-bold text-foreground mb-4">
                                {plan.name}
                            </h3>

                            {/* Price */}
                            <div className="flex items-baseline gap-1 mb-6">
                                <span className="text-sm text-muted-foreground">{t.pricing.startingFrom}</span>
                                <span className="text-4xl font-black text-primary">{plan.startingFrom}</span>
                                <span className="text-sm text-muted-foreground">{t.pricing.currency} {plan.unit}</span>
                            </div>

                            {/* Features */}
                            <ul className="space-y-3 mb-8">
                                {plan.features.map((feature, fi) => (
                                    <li key={fi} className="flex items-center gap-3 text-sm text-foreground">
                                        <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                        </svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            {/* CTA */}
                            <a
                                href={getWhatsAppLink(`I'm interested in the ${plan.name} plan.`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold transition-all duration-300 hover:scale-[1.02] ${plan.popular
                                        ? 'bg-gradient-to-r from-primary to-primary/85 text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-primary/40'
                                        : 'bg-muted text-foreground hover:bg-primary hover:text-primary-foreground'
                                    }`}
                            >
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                                {t.pricing.cta}
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
