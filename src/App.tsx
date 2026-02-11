import { LanguageProvider } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import ServicesSection from './components/ServicesSection';
import WhyChooseSection from './components/WhyChooseSection';
import ResultsSection from './components/ResultsSection';
import PricingSection from './components/PricingSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

export default function App() {
    return (
        <ThemeProvider>
            <LanguageProvider>
                <div className="min-h-screen bg-background text-foreground">
                    <Navbar />
                    <main>
                        <HeroSection />
                        <ProblemSection />
                        <SolutionSection />
                        <ServicesSection />
                        <WhyChooseSection />
                        <ResultsSection />
                        <PricingSection />
                        <FAQSection />
                    </main>
                    <Footer />
                    <WhatsAppFloat />
                </div>
            </LanguageProvider>
        </ThemeProvider>
    );
}
