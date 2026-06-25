/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Clock,
  Instagram,
  MapPin,
  Menu,
  X,
  Star,
  Award,
  Check,
  Phone,
  MessageCircle,
  ShieldAlert,
  CalendarCheck2,
  ChevronRight,
  UserCheck,
  Stethoscope,
  Building,
  Wand2,
  Droplet,
  Flower2,
  HeartPulse,
  Wind,
  Plus,
  Compass,
  CheckCircle2,
  Eye,
  Mail
} from 'lucide-react';

import { Language, Service, GalleryItem, Testimonial } from './types';
import { TRANSLATIONS, SERVICES, TESTIMONIALS, GALLERY } from './data';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import ServiceDetailModal from './components/ServiceDetailModal';
import ReservationForm from './components/ReservationForm';
import ClientReviews from './components/ClientReviews';

// Mapping string icons to real Lucide components
const ICON_MAP: Record<string, any> = {
  Sparkles,
  Droplet,
  Flower2,
  HeartPulse,
  Wind,
  Accessibility: Compass,
  FlameKindling: FlameKindlingIcon
};

// Custom mini helper for FlameKindling shape
function FlameKindlingIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2c1 2 2.5 3.5 4.5 4.5c2-1 3.5-2.5 4.5-4.5c-1 3-2.5 5.5-5.5 6.5c-3-1-5.5-2.5-6.5-5.5Z" />
      <path d="M12 22s-5-2.5-5-7c0-2.5 1-4.5 2.5-6c1.5 1.5 2.5 3.5 2.5 6h2s0-4.5 2.5-6C18 10.5 19 12.5 19 15c0 4.5-5 7-5 7Z" />
      <path d="M5 20c-1 1-3 1.5-4 .5s.5-3 .5-4" />
      <path d="M19 20c1 1 3 1.5 4 .5s-.5-3-.5-4" />
    </svg>
  );
}

export default function App() {
  const [lang, setLang] = useState<Language>('fr');
  const [activePage, setActivePage] = useState<'home' | 'about' | 'services' | 'gallery' | 'testimonials'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeServiceTab, setActiveServiceTab] = useState<'all' | 'medical' | 'beauty' | 'slimming'>('all');
  const [activeGalleryTab, setActiveGalleryTab] = useState<'all' | 'center' | 'treatment' | 'before-after'>('all');
  
  // Service detailed modal state
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  
  // Booking preselection state
  const [preselectedServiceId, setPreselectedServiceId] = useState('');

  // Diagnostic Assistant State
  const [diagnosticOpen, setDiagnosticOpen] = useState(false);
  const [diagnosticStep, setDiagnosticStep] = useState(1);
  const [diagnosticConcern, setDiagnosticConcern] = useState('');
  const [diagnosticSkinType, setDiagnosticSkinType] = useState('');
  const [diagnosticSuggestion, setDiagnosticSuggestion] = useState<string | null>(null);

  // Gallery interactive lightbox
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // Gallery subcategory filter state for before-after results
  const [activeGallerySubcategory, setActiveGallerySubcategory] = useState<'all' | 'aesthetic' | 'cupping' | 'slimming' | 'lifting' | 'facebody'>('all');

  // Reset subcategory selection when the main gallery tab changes
  useEffect(() => {
    setActiveGallerySubcategory('all');
  }, [activeGalleryTab]);

  const t = TRANSLATIONS[lang];
  const servicesData = SERVICES[lang];
  const servicesList = Object.values(servicesData);
  const testimonials = TESTIMONIALS[lang];

  // Filters services based on active tab
  const filteredServices = servicesList.filter((svc) => {
    if (activeServiceTab === 'all') return true;
    return svc.category === activeServiceTab;
  });

  // Filters gallery items based on active tab and subcategory
  const filteredGallery = GALLERY.filter((item) => {
    if (activeGalleryTab === 'all') return true;
    if (item.category !== activeGalleryTab) return false;
    
    // If we are in before-after category, apply the subcategory filter
    if (activeGalleryTab === 'before-after') {
      if (activeGallerySubcategory === 'all') return true;
      return item.subcategory === activeGallerySubcategory;
    }
    
    return true;
  });

  // Safe scroll helper to move smoothly
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileMenuOpen(false);
  };

  // Safe tabbed page switcher helper with clean SEO URL pushes!
  const navigateToPage = (pageId: 'home' | 'about' | 'services' | 'gallery' | 'testimonials', subPath?: string) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Derive correct SEO path
    let path = '/';
    if (pageId === 'about') {
      path = '/nutritionniste-fes';
    } else if (pageId === 'services') {
      path = subPath || '/soins-amincissement-fes';
    } else if (pageId === 'testimonials') {
      path = '/';
    }

    try {
      window.history.pushState({ pageId }, '', path);
    } catch (e) {
      window.location.hash = path;
    }
  };

  // Synchronize state with incoming URL pathname or hash!
  useEffect(() => {
    const handleUrlRouting = () => {
      const path = window.location.pathname.toLowerCase() || '/';
      const hash = window.location.hash.toLowerCase();
      const targetPath = (hash ? hash.replace('#', '') : path).replace(/\/$/, '');

      if (targetPath === '/nutritionniste-fes' || targetPath === 'nutritionniste-fes') {
        setActivePage('about');
      } else if (targetPath === '/perte-de-poids-fes' || targetPath === 'perte-de-poids-fes') {
        setActivePage('services');
        setActiveServiceTab('slimming');
      } else if (targetPath === '/soins-amincissement-fes' || targetPath === 'soins-amincissement-fes') {
        setActivePage('services');
        setActiveServiceTab('slimming');
      } else if (targetPath === '/lifting-colombien-fes' || targetPath === 'lifting-colombien-fes') {
        setActivePage('services');
        setActiveServiceTab('slimming');
        // Pre-open standard Lifting colombien modal
        setTimeout(() => {
          const matchingSvc = servicesList.find(s => s.id === 'lifting' || s.title.toLowerCase().includes('lifting') || s.title.toLowerCase().includes('كولومبي'));
          if (matchingSvc) {
            setSelectedService(matchingSvc);
            setIsServiceModalOpen(true);
          }
        }, 150);
      } else if (targetPath === '/cupping-therapy-fes' || targetPath === 'cupping-therapy-fes') {
        setActivePage('services');
        setActiveServiceTab('medical');
        setTimeout(() => {
          const matchingSvc = servicesList.find(s => s.id === 'hijama' || s.title.toLowerCase().includes('hijama') || s.title.toLowerCase().includes('حجامة'));
          if (matchingSvc) {
            setSelectedService(matchingSvc);
            setIsServiceModalOpen(true);
          }
        }, 150);
      } else if (targetPath === '/contact' || targetPath === 'contact') {
        setActivePage('home');
        setTimeout(() => {
          scrollTo('booking-section');
        }, 400);
      } else {
        setActivePage('home');
      }
    };

    window.addEventListener('popstate', handleUrlRouting);
    handleUrlRouting(); // First check on mount

    return () => {
      window.removeEventListener('popstate', handleUrlRouting);
    };
  }, []);

  // Update HTML Document SEO Title and Description elements reactively
  useEffect(() => {
    let titleStr = "Centre Dina Minceur | Nutritionniste & Soins Amincissement à Fès";
    let descStr = "Centre Dina Minceur à Fès spécialisé en nutrition, perte de poids, amincissement, rééquilibrage alimentaire et soins esthétiques. Accompagnement personnalisé pour atteindre vos objectifs santé et bien-être.";

    if (activePage === 'about') {
      titleStr = "Nutritionniste Fès — Dr. Kenza Choujaae | Centre Dina Minceur";
      descStr = "Découvrez l'approche humaine et scientifique de Dr. Kenza Choujaae, nutritionniste spécialiste à Fès. Prenez RDV pour votre programme minceur sur-mesure.";
    } else if (activePage === 'services') {
      if (activeServiceTab === 'slimming') {
        titleStr = "Soins Amincissement & Perte de Poids à Fès | Centre Dina Minceur";
        descStr = "Affinez votre silhouette de façon naturelle à Fès. Découvrez nos séances de Lifting Colombien, amincissement personnalisé et svelte-coaching.";
      } else if (activeServiceTab === 'medical') {
        titleStr = "Hijama Médicale & Cupping Thérapeutique à Fès | Dina Minceur";
        descStr = "Bénéficiez de la Hijama (cupping) clinique et thérapeutique dans un cadre haut de gamme, stérile et 100% sécurisé par Dr. Kenza Choujaae à Fès.";
      } else {
        titleStr = "Prestations Beauté, Visage Hydrafacial & Soins à Fès — Dina Minceur";
        descStr = "Prenez soin de votre corps et de votre peau au Centre Dina Minceur Fès. Hydrafacial haute performance, bien-être cutané et détoxification complète.";
      }
    } else if (activePage === 'gallery') {
      titleStr = "Résultats & Photos du Centre Minceur à Fès | Centre Dina Minceur";
      descStr = "Découvrez en images notre centre chic de soins à Fès, nos outils professionnels d'amincissement et les splendides résultats minceur de nos patientes.";
    }

    document.title = titleStr;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', descStr);
    }
  }, [activePage, activeServiceTab]);

  // Open modal callback
  const handleOpenServiceModal = (service: Service) => {
    setSelectedService(service);
    setIsServiceModalOpen(true);
  };

  // Pre-fill booking form scroll callback
  const handleSelectAndBook = (serviceId: string) => {
    setPreselectedServiceId(serviceId);
    setTimeout(() => {
      scrollTo('booking-section');
    }, 100);
  };

  // Simple automated skin and body recommendation logical flow
  const handleDiagnosticSubmit = () => {
    if (diagnosticConcern === 'cellulite' || diagnosticConcern === 'weight') {
      setDiagnosticSuggestion('slimming'); // Reminds them of Soins Minceur / Colombian Lifting
    } else if (diagnosticConcern === 'acne' || diagnosticConcern === 'wrinkles') {
      setDiagnosticSuggestion('aesthetic'); // Reminds them of Médecine Esthétique
    } else if (diagnosticConcern === 'backpain' || diagnosticConcern === 'fatigue') {
      setDiagnosticSuggestion('wet'); // Wet or dry cupping therapy
    } else {
      setDiagnosticSuggestion('facebody'); // Hydrafacial and luxury massages
    }
    setDiagnosticStep(2);
  };

  const resetDiagnostic = () => {
    setDiagnosticStep(1);
    setDiagnosticConcern('');
    setDiagnosticSkinType('');
    setDiagnosticSuggestion(null);
    setDiagnosticOpen(false);
  };

  return (
    <div className={`min-h-screen text-charcoal font-sans selection:bg-rose-accent/40 selection:text-charcoal ${lang === 'ar' ? 'font-sans text-right-rtl' : ''}`}>
      
      {/* Main Elegant Header / Desktop Navbar */}
      <header className="sticky top-0 z-40 bg-white border-b border-gold-accent/20 transition-all shadow-sm font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-10 h-20 flex items-center justify-between">
          
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigateToPage('home')}>
            <img
              src="https://i.postimg.cc/4xbM8b8z/Chat-GPT-Image-Jun-20-2026-06-38-54-PM.png"
              alt="Logo centre Dina minceur"
              className="w-10 h-10 object-cover rounded-full border border-gold-accent hover:scale-105 transition-transform duration-300 shadow-sm shrink-0"
              referrerPolicy="no-referrer"
            />
            <span className="text-charcoal font-sans flex flex-col justify-center leading-tight">
              {lang === 'fr' ? (
                <>
                  <span className="text-base sm:text-lg font-bold tracking-tight">centre <span className="text-gold-accent font-black font-serif">Dina minceur</span></span>
                  <span className="text-[10px] text-charcoal/60 tracking-normal font-semibold uppercase">nutritionniste - soin amincissement</span>
                </>
              ) : (
                <>
                  <span className="text-base sm:text-lg font-bold tracking-tight">مركز <span className="text-gold-accent font-black">دينا رشاقة</span></span>
                  <span className="text-[10px] text-charcoal/60 tracking-normal font-semibold">أخصائية تغذية وعلاج السمنة</span>
                </>
              )}
            </span>
          </div>

          {/* Desktop Links (No decoration, pure hover aesthetics) */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-widest text-charcoal/80 uppercase font-sans">
            <button
              onClick={() => navigateToPage('home')}
              className={`transition-colors cursor-pointer pb-1 border-b-2 ${activePage === 'home' ? 'text-gold-accent font-bold border-gold-accent' : 'border-transparent text-charcoal/80 hover:text-gold-accent'}`}
            >
              {t.navHome}
            </button>
            <button
              onClick={() => navigateToPage('about')}
              className={`transition-colors cursor-pointer pb-1 border-b-2 ${activePage === 'about' ? 'text-gold-accent font-bold border-gold-accent' : 'border-transparent text-charcoal/80 hover:text-gold-accent'}`}
            >
              {t.navAbout}
            </button>
            <button
              onClick={() => navigateToPage('services')}
              className={`transition-colors cursor-pointer pb-1 border-b-2 ${activePage === 'services' ? 'text-gold-accent font-bold border-gold-accent' : 'border-transparent text-charcoal/80 hover:text-gold-accent'}`}
            >
              {t.navServices}
            </button>
            <button
              onClick={() => navigateToPage('gallery')}
              className={`transition-colors cursor-pointer pb-1 border-b-2 ${activePage === 'gallery' ? 'text-gold-accent font-bold border-gold-accent' : 'border-transparent text-charcoal/80 hover:text-gold-accent'}`}
            >
              {t.navGallery}
            </button>
          </nav>

          {/* Action CTAs and Language Switcher */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Language Switch */}
            <div className="bg-charcoal/5 p-0.5 rounded-full flex border border-charcoal/10 font-sans">
              <button
                onClick={() => setLang('fr')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${lang === 'fr' ? 'bg-white text-rose-dark shadow-xs' : 'text-charcoal/60 hover:text-charcoal'}`}
              >
                FR
              </button>
              <button
                onClick={() => setLang('ar')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${lang === 'ar' ? 'bg-white text-rose-dark shadow-xs' : 'text-charcoal/60 hover:text-charcoal'}`}
              >
                العربية
              </button>
            </div>

            {/* Booking CTA */}
            <button
              onClick={() => {
                if (activePage !== 'home') {
                  navigateToPage('home');
                  setTimeout(() => scrollTo('booking-section'), 300);
                } else {
                  scrollTo('booking-section');
                }
              }}
              className="px-6 py-2.5 bg-rose-dark hover:bg-rose-accent text-white rounded-full text-xs font-bold flex items-center gap-2 shadow-sm hover:shadow-md transition-all cursor-pointer font-sans"
            >
              <CalendarCheck2 className="w-4 h-4" />
              <span>{lang === 'fr' ? 'Réserver un soin' : 'احجزي موعدكِ الآن'}</span>
            </button>
          </div>

          {/* Mobile Right Icons (Hamburger & Language) */}
          <div className="flex items-center gap-3 md:hidden font-sans">
            <div className="bg-charcoal/5 p-0.5 rounded-full flex border border-charcoal/10 scale-90">
              <button
                onClick={() => setLang('fr')}
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${lang === 'fr' ? 'bg-white text-rose-dark shadow-xs' : 'text-charcoal/60'}`}
              >
                FR
              </button>
              <button
                onClick={() => setLang('ar')}
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${lang === 'ar' ? 'bg-white text-rose-dark shadow-xs' : 'text-charcoal/60'}`}
              >
                AR
              </button>
            </div>
            <button
              id="mobile-hamburger-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-charcoal/80 hover:text-charcoal cursor-pointer"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Overlay Dialog */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-lg border-b border-gold-accent/10 absolute top-20 left-0 w-full z-30 shadow-xl overflow-hidden font-sans"
          >
            <div className={`px-6 py-8 space-y-4 flex flex-col text-sm uppercase font-semibold tracking-wider text-charcoal/80 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
              <button
                onClick={() => navigateToPage('home')}
                className={`py-2 border-b border-charcoal/5 block ${activePage === 'home' ? 'text-gold-accent font-bold' : 'hover:text-rose-dark'}`}
              >
                {t.navHome}
              </button>
              <button
                onClick={() => navigateToPage('about')}
                className={`py-2 border-b border-charcoal/5 block ${activePage === 'about' ? 'text-gold-accent font-bold' : 'hover:text-rose-dark'}`}
              >
                {t.navAbout}
              </button>
              <button
                onClick={() => navigateToPage('services')}
                className={`py-2 border-b border-charcoal/5 block ${activePage === 'services' ? 'text-gold-accent font-bold' : 'hover:text-rose-dark'}`}
              >
                {t.navServices}
              </button>
              <button
                onClick={() => navigateToPage('gallery')}
                className={`py-2 border-b border-charcoal/5 block ${activePage === 'gallery' ? 'text-gold-accent font-bold' : 'hover:text-rose-dark'}`}
              >
                {t.navGallery}
              </button>
              <button
                id="mobile-drawer-book-btn"
                onClick={() => {
                  navigateToPage('home');
                  setTimeout(() => scrollTo('booking-section'), 300);
                }}
                className="w-full py-3.5 bg-rose-dark text-white rounded-full text-center text-xs tracking-widest font-semibold uppercase mt-4 block shadow-md"
              >
                {t.navContact}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {activePage === 'home' && (
        <>
          {/* Home Hero Section */}
          <section id="hero-section" className="relative bg-gradient-to-br from-[#FDF2F2] to-white overflow-hidden py-16 md:py-28">
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-rose-accent/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-0 w-96 h-96 bg-medical-green/40 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Title and details */}
            <div className={`lg:col-span-7 space-y-6 md:space-y-8 ${lang === 'ar' ? 'lg:order-2 text-right' : 'text-left'}`}>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className={`inline-flex items-center gap-2 bg-rose-accent/15 px-4 py-1.5 rounded-full border border-rose-accent/20 cursor-pointer ${lang === 'ar' ? 'flex-row-reverse' : ''}`}
                onClick={() => setDiagnosticOpen(true)}
              >
                <Sparkles className="w-4 h-4 text-rose-dark" />
                <span className="text-[11px] font-bold text-rose-dark uppercase tracking-wider font-sans">
                  {lang === 'fr' ? 'Votre bilan silhouette personnalisé gratuit ✦ Commencer ici' : 'اكتشفي احتياجات جسمكِ بدقة ✦ ابدئي التشخيص الفوري'}
                </span>
              </motion.div>

              <div className="space-y-4">
                <motion.h2
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-gold-accent font-serif italic text-xl font-medium"
                >
                  {lang === 'fr' ? 'Élégance, bien-être & technologie de pointe' : 'بوابتكِ الفاخرة لتناسق القوام والصحة المثالية'}
                </motion.h2>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className="text-4xl sm:text-5xl lg:text-6.5xl font-sans font-bold leading-tight text-charcoal tracking-tight"
                >
                  {lang === 'fr' ? (
                    <>
                      soins amincissement & <br/> 
                      <span className="text-rose-accent">cupping thérapie</span>
                    </>
                  ) : (
                    <>
                      العناية الجمالية و <br/> 
                      <span className="text-rose-accent font-bold">الحجامة الطبية</span>
                    </>
                  )}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="text-lg text-charcoal/70 leading-relaxed max-w-lg font-sans"
                >
                  {t.heroSubtitle}
                </motion.p>
              </div>

              {/* Bullet mini badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className={`flex flex-wrap gap-3 ${lang === 'ar' ? 'justify-end' : ''}`}
              >
                <div className="flex items-center gap-1.5 text-xs bg-white py-1.5 px-3.5 rounded-full shadow-xs border border-gold-accent/15 font-sans font-medium">
                  <Check className="w-3.5 h-3.5 text-green-dark stroke-[3]" />
                  <span>{lang === 'fr' ? 'Diplôme d’État d’Infirmière' : 'ممرضة حاصلة على دبلوم معتمد من الدولة'}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs bg-white py-1.5 px-3.5 rounded-full shadow-xs border border-gold-accent/15 font-sans font-medium">
                  <Check className="w-3.5 h-3.5 text-green-dark stroke-[3]" />
                  <span>{lang === 'fr' ? 'Cadre Médical Agréé' : 'معدات طبية معقمة أحادية الاستخدام'}</span>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className={`flex flex-col sm:flex-row gap-4 pt-2 ${lang === 'ar' ? 'sm:justify-end' : ''}`}
              >
                <button
                  id="hero-book-now-btn"
                  onClick={() => scrollTo('booking-section')}
                  className="px-10 py-4 bg-gold-accent hover:bg-gold-dark text-white font-bold text-sm rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 active:scale-98 flex items-center justify-center gap-2 cursor-pointer font-sans"
                >
                  <CalendarCheck2 className="w-5 h-5" />
                  <span>{t.heroCtaBook}</span>
                </button>
                <button
                  onClick={() => navigateToPage('services')}
                  className="px-10 py-4 border-2 border-rose-accent text-rose-dark rounded-full font-bold hover:bg-rose-accent hover:text-white transition-all flex items-center justify-center gap-2 cursor-pointer font-sans"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>{lang === 'fr' ? 'Nos Services' : 'خدماتنا'}</span>
                </button>
              </motion.div>
            </div>

            {/* Right Column: Hero Profile Card */}
            <div className={`lg:col-span-5 relative ${lang === 'ar' ? 'lg:order-1' : ''} flex items-center justify-center`}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="absolute -inset-4 border-2 border-gold-accent/30 rounded-2xl hidden sm:block pointer-events-none" />
                <div className="w-72 sm:w-80 h-[450px] bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col border border-gold-accent/15">
                  <div className="h-3/5 bg-medical-green flex items-center justify-center relative overflow-hidden group">
                    <img
                      src="https://i.postimg.cc/nhXqVhJM/Dr-Kenza-Choujaae1-(1).png"
                      alt="Dr. Kenza Choujaae - centre Dina minceur - nutritionniste soin amincissement"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur-md p-3 rounded-lg border border-white">
                      <p className="text-xs font-bold text-gold-accent uppercase tracking-tighter">
                        {lang === 'fr' ? "Accréditée par l'État" : "ممرضة مجازة من الدولة"}
                      </p>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-center">
                    <h3 className="text-xl font-bold text-charcoal font-serif">
                      {lang === 'fr' ? 'Dr. Kenza Choujaae' : 'د. كنزة شجاع'}
                    </h3>
                    <p className="text-sm text-charcoal/50 italic font-sans font-medium">
                      {lang === 'fr' ? 'Infirmière Spécialisée' : 'ممرضة خريجة الدولة متخصصة'}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2 text-[10px] font-sans">
                      <span className="bg-medical-green text-green-dark px-2 py-1 rounded-full border border-green-accent/25 font-semibold">
                        {lang === 'fr' ? 'Médecine Esthétique' : 'الطب التجميلي'}
                      </span>
                      <span className="bg-luxury-pink text-rose-dark px-2 py-1 rounded-full border border-rose-accent/25 font-semibold">
                        {lang === 'fr' ? 'Cupping Therapy' : 'الحجامة الطبية'}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust & Guarantee Banner */}
      <section className="bg-white border-y border-gold-accent/15 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            
            <div className="space-y-1.5">
              <span className="text-xl md:text-2xl font-bold font-serif text-rose-dark block">100%</span>
              <span className="text-xs text-charcoal/60 font-sans font-medium uppercase tracking-wider block">
                {lang === 'fr' ? 'Hygiénique & Stérile' : 'تعقيم طبي كامل'}
              </span>
            </div>
            
            <div className="space-y-1.5 border-l border-charcoal/10">
              <span className="text-xl md:text-2xl font-bold font-serif text-gold-dark block">State-Certified</span>
              <span className="text-xs text-charcoal/60 font-sans font-medium uppercase tracking-wider block">
                {lang === 'fr' ? "Infirmière d'État" : 'ممرضة خريجة الدولة'}
              </span>
            </div>
            
            <div className="space-y-1.5 border-l border-charcoal/10">
              <span className="text-xl md:text-2xl font-bold font-serif text-rose-dark block">Non-Invasive</span>
              <span className="text-xs text-charcoal/60 font-sans font-medium uppercase tracking-wider block">
                {lang === 'fr' ? 'Technologies Sûres' : 'تقنيات آمنة وطبيعية'}
              </span>
            </div>
            
            <div className="space-y-1.5 border-l border-charcoal/10">
              <span className="text-xl md:text-2xl font-bold font-serif text-gold-dark block">Fès</span>
              <span className="text-xs text-charcoal/60 font-sans font-medium uppercase tracking-wider block">
                {lang === 'fr' ? 'Accès Facile' : 'موقع وتوصيل سهل'}
              </span>
            </div>

          </div>
        </div>
      </section>

        </>
      )}

      {activePage === 'about' && (
        <>
          {/* About Founder Section (À Propos) */}
          <section id="about-section" className="py-20 bg-soft-bg/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left: Founder Portait or Illustration */}
            <div className="lg:col-span-12 xl:col-span-5 relative">
              <div className="relative max-w-sm mx-auto">
                {/* Gold frames */}
                <div className="absolute inset-0 border-2 border-gold-dark/20 rounded-2xl transform translate-x-3 translate-y-3" />
                
                <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-3/4 border border-gold-accent/20 bg-white">
                  {/* Represent Dr. Kenza holding facial/cupping diagnostic profile cleanly */}
                  <img
                    src="https://i.postimg.cc/d1Lb4dP2/Dr-Kenza-Choujaae1.png"
                    alt="Dr. Kenza Choujaae - Profil Cabinet"
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white text-left font-sans">
                    <span className="text-[10px] uppercase font-bold text-gold-light tracking-wider bg-gold-dark/40 px-2 py-0.5 rounded-full border border-gold-accent/20">
                      Expertise Esthétique
                    </span>
                    <h4 className="text-lg font-medium tracking-wide mt-1">Dr. Kenza Choujaae</h4>
                    <p className="text-xs opacity-75">{lang === 'fr' ? 'Cabinet Fès' : 'فاس'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Resume, Details */}
            <div className={`lg:col-span-12 xl:col-span-7 space-y-6 md:space-y-8 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
              <div className="space-y-3">
                <span className="text-[11px] font-semibold text-rose-dark uppercase tracking-wider bg-rose-accent/15 px-3 py-1 rounded-full border border-rose-accent/20">
                  {t.founderTitle}
                </span>
                <h3 className="text-3xl md:text-4xl font-display font-medium text-charcoal tracking-tight">
                  {t.founderSubtitle}
                </h3>
                <p className="text-sm font-semibold text-gold-dark tracking-wide uppercase">
                  {t.founderRole}
                </p>
              </div>

              <div className="space-y-4 text-sm md:text-base text-charcoal/75 leading-relaxed font-sans">
                <p>{t.founderBio1}</p>
                <p>{t.founderBio2}</p>
              </div>

              {/* Grid of badges and guarantees */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                
                <div className={`flex gap-3 items-center ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 rounded-full bg-rose-accent/20 text-rose-dark flex items-center justify-center shrink-0">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div className={`text-left font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                    <p className="font-semibold text-xs text-charcoal">{t.founderBadge1}</p>
                    <p className="text-[10px] text-charcoal/60">{lang === 'fr' ? 'Infirmière diplômée d’Etat accréditée' : 'دبلوم التمريض المعتمد من وزارة الصحة'}</p>
                  </div>
                </div>

                <div className={`flex gap-3 items-center ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 rounded-full bg-medical-green text-green-dark flex items-center justify-center shrink-0">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <div className={`text-left font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                    <p className="font-semibold text-xs text-charcoal">{t.founderBadge2}</p>
                    <p className="text-[10px] text-charcoal/60">{lang === 'fr' ? 'Protocoles cliniques rigoureux' : 'تعقيم طبي ومتابعة مستمرة'}</p>
                  </div>
                </div>

                <div className={`flex gap-3 items-center ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 rounded-full bg-gold-light/40 text-gold-dark flex items-center justify-center shrink-0">
                    <Building className="w-5 h-5" />
                  </div>
                  <div className={`text-left font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                    <p className="font-semibold text-xs text-charcoal">{t.founderBadge3}</p>
                    <p className="text-[10px] text-charcoal/60">{lang === 'fr' ? 'Ventouses jetables individuelles' : 'معدات استهلاك أحادية لكل زبونة'}</p>
                  </div>
                </div>

                <div className={`flex gap-3 items-center ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 rounded-full bg-rose-accent/20 text-rose-dark flex items-center justify-center shrink-0">
                    <Wand2 className="w-5 h-5" />
                  </div>
                  <div className={`text-left font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                    <p className="font-semibold text-xs text-charcoal">{t.founderBadge4}</p>
                    <p className="text-[10px] text-charcoal/60">{lang === 'fr' ? "Fiche d'évaluation au premier jour" : 'تشخيص مسبق قبل بدء الحصص'}</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>
        </>
      )}

      {activePage === 'services' && (
        <>
          {/* Services Section */}
          <section id="services-section" className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-3 mb-10">
            <span className="text-[11px] font-semibold text-rose-dark uppercase bg-rose-accent/15 py-1 px-4 rounded-full border border-rose-accent/20 inline-block tracking-wider">
              {lang === 'fr' ? "Nos Prestations Médicales & Beauté" : "أرقى بروتوكولات العناية والصحة"}
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-medium text-charcoal tracking-tight">
              {t.servicesTitle}
            </h2>
            <p className="text-sm md:text-base text-charcoal/65 max-w-xl mx-auto">
              {t.servicesSubtitle}
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12 font-sans">
            <button
              onClick={() => setActiveServiceTab('all')}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all border ${activeServiceTab === 'all' ? 'bg-rose-dark text-white border-rose-dark shadow-sm' : 'bg-soft-bg text-charcoal/70 border-charcoal/10 hover:border-charcoal/30'}`}
            >
              {lang === 'fr' ? 'Tous nos soins' : 'كافة الخدمات'}
            </button>
            <button
              onClick={() => setActiveServiceTab('medical')}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all border ${activeServiceTab === 'medical' ? 'bg-rose-dark text-white border-rose-dark shadow-sm' : 'bg-soft-bg text-charcoal/70 border-charcoal/10 hover:border-charcoal/30'}`}
            >
              🛠️ {lang === 'fr' ? 'Médical & Hijama' : 'الحجامة والطب التجميلي'}
            </button>
            <button
              onClick={() => setActiveServiceTab('beauty')}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all border ${activeServiceTab === 'beauty' ? 'bg-rose-dark text-white border-rose-dark shadow-sm' : 'bg-soft-bg text-charcoal/70 border-charcoal/10 hover:border-charcoal/30'}`}
            >
              🌸 {lang === 'fr' ? 'Beauté & Lift' : 'الرفع الكولومبي والجمال'}
            </button>
            <button
              onClick={() => setActiveServiceTab('slimming')}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all border ${activeServiceTab === 'slimming' ? 'bg-rose-dark text-white border-rose-dark shadow-sm' : 'bg-soft-bg text-charcoal/70 border-charcoal/10 hover:border-charcoal/30'}`}
            >
              📏 {lang === 'fr' ? 'Silhouette & Minceur' : 'التخسيس وتنسيق القوام'}
            </button>
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((svc) => {
                const IconComponent = ICON_MAP[svc.iconName] || Sparkles;
                return (
                  <motion.div
                    key={svc.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95, y: 25 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    exit={{ opacity: 0, scale: 0.9, y: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className={`bg-soft-bg/50 border border-gold-accent/15 rounded-3xl p-6 hover:shadow-xl hover:border-rose-accent/40 transition-all flex flex-col justify-between ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                  >
                    <div className="space-y-4">
                      {/* Icon & Category Tag */}
                      <div className={`flex justify-between items-center ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <div className="w-12 h-12 bg-rose-accent/20 text-rose-dark rounded-2xl flex items-center justify-center shadow-xs">
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-bold tracking-widest uppercase bg-gold-light/40 py-1 px-3 rounded-full text-gold-dark font-sans border border-gold-accent/20">
                          {svc.category === 'medical' 
                            ? (lang === 'fr' ? 'Clinique' : 'طبي')
                            : svc.category === 'slimming'
                            ? (lang === 'fr' ? 'Silhouette' : 'تخسيس')
                            : (lang === 'fr' ? 'Beauté' : 'تجميل')}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-xl font-display font-medium text-charcoal">
                          {svc.title}
                        </h3>
                        <p className="text-sm text-charcoal/70 leading-relaxed font-sans line-clamp-3">
                          {svc.shortDesc}
                        </p>
                      </div>

                      {/* Display duration & price */}
                      <div className={`flex flex-wrap items-center gap-3 text-xs text-charcoal/60 font-sans font-medium ${lang === 'ar' ? 'flex-row-reverse justify-start' : ''}`}>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-rose-dark" />
                          <span>{svc.duration}</span>
                        </div>
                        <div className="flex items-center gap-1 bg-gold-light/45 py-0.5 px-2 rounded-lg text-gold-dark font-semibold border border-gold-accent/15">
                          <span>{svc.price}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-charcoal/5 mt-6 flex flex-col sm:flex-row gap-2.5 items-center justify-between">
                      <button
                        onClick={() => handleOpenServiceModal(svc)}
                        className="w-full sm:w-auto text-xs font-bold text-rose-dark hover:text-gold-dark transition-colors flex items-center gap-1 py-1 font-sans justify-center cursor-pointer"
                      >
                        <span>{lang === 'fr' ? 'En savoir plus' : 'مزيد من التفاصيل'}</span>
                        <ChevronRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                      </button>
                      <button
                        onClick={() => handleSelectAndBook(svc.id)}
                        className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-white hover:bg-rose-dark hover:text-white text-rose-dark border border-rose-accent/40 text-xs font-semibold uppercase tracking-wider transition-all shadow-xs cursor-pointer font-sans"
                      >
                        {lang === 'fr' ? 'Réserver' : 'حجز الحصة'}
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* Unique Premium Experience Diagnostic Interactive Box */}
      <section className="bg-linear-to-r from-luxury-pink to-medical-green py-12 border-y border-gold-accent/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-6 md:p-10 shadow-lg border border-gold-accent/15 max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              
              <div className={`space-y-2 max-w-md ${lang === 'ar' ? 'text-right' : ''}`}>
                <div className="flex items-center gap-2 text-rose-dark">
                  <Sparkles className="w-5 h-5" />
                  <span className="text-xs uppercase font-bold tracking-widest font-sans">{lang === 'fr' ? 'Conseil & Recommandation' : 'استشاري التجميل والصحي'}</span>
                </div>
                <h3 className="text-2xl font-display font-medium text-charcoal">
                  {lang === 'fr' ? 'Vous hésitez sur le soin idéal ?' : 'حائرة في اختيار الحصة المناسبة ؟'}
                </h3>
                <p className="text-xs text-charcoal/70 leading-relaxed font-sans">
                  {lang === 'fr' 
                    ? "Notre outil intelligent vous recommande la prestation la plus bénéfique selon vos besoins."
                    : "قومي بالإجابة على سؤالين بسيطين لنقترح عليك العلاج الأمثل لحالتك الجسدية فورياً."}
                </p>
              </div>

              <div>
                {!diagnosticOpen ? (
                  <button
                    id="open-diagnostic-btn"
                    onClick={() => {
                      setDiagnosticOpen(true);
                      setDiagnosticStep(1);
                    }}
                    className="px-8 py-4 rounded-full bg-linear-to-r from-rose-dark to-rose-accent hover:from-rose-dark hover:to-rose-dark/90 text-white font-medium text-xs uppercase tracking-widest font-sans shadow-md cursor-pointer text-center"
                  >
                    {lang === 'fr' ? 'Lancer le diagnostic ✦' : 'ابدئي فحص الجسم ✦'}
                  </button>
                ) : (
                  <div className="p-4 bg-soft-bg rounded-2xl border border-charcoal/5 min-w-[280px] sm:min-w-[340px] space-y-4 font-sans text-xs">
                    {diagnosticStep === 1 ? (
                      <div className="space-y-3">
                        <p className="font-bold text-charcoal">{lang === 'fr' ? '1. Quel est votre objectif principal ?' : '1. ما هو هدفك الرئسي أو المشكل ؟'}</p>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => setDiagnosticConcern('cellulite')}
                            className={`p-2 rounded-lg border text-left-rtl text-[11px] ${diagnosticConcern === 'cellulite' ? 'bg-rose-accent/30 border-rose-accent text-rose-dark' : 'bg-white border-charcoal/10 hover:border-rose-accent'}`}
                          >
                            🍑 {lang === 'fr' ? 'Cellulite / Galbe' : 'شد السيلوليت ونحت المؤخرة'}
                          </button>
                          <button
                            onClick={() => setDiagnosticConcern('weight')}
                            className={`p-2 rounded-lg border text-left-rtl text-[11px] ${diagnosticConcern === 'weight' ? 'bg-rose-accent/30 border-rose-accent text-rose-dark' : 'bg-white border-charcoal/10 hover:border-rose-accent'}`}
                          >
                            📏 {lang === 'fr' ? 'Raffermir / Mincir' : 'تنحيف البطن والخصر'}
                          </button>
                          <button
                            onClick={() => setDiagnosticConcern('acne')}
                            className={`p-2 rounded-lg border text-left-rtl text-[11px] ${diagnosticConcern === 'acne' ? 'bg-rose-accent/30 border-rose-accent text-rose-dark' : 'bg-white border-charcoal/10 hover:border-rose-accent'}`}
                          >
                            ✨ {lang === 'fr' ? 'Peau fatiguée / Acné' : 'نضارة البشرة والتصبغات'}
                          </button>
                          <button
                            onClick={() => setDiagnosticConcern('backpain')}
                            className={`p-2 rounded-lg border text-left-rtl text-[11px] ${diagnosticConcern === 'backpain' ? 'bg-rose-accent/30 border-rose-accent text-rose-dark' : 'bg-white border-charcoal/10 hover:border-rose-accent'}`}
                          >
                            🌿 {lang === 'fr' ? 'Douleurs dos / Fatigue' : 'آلام الظهر وتعب العضلات'}
                          </button>
                        </div>
                        <div className="flex gap-2 justify-end pt-1">
                          <button onClick={resetDiagnostic} className="text-charcoal/50 hover:text-charcoal px-2">{lang === 'fr' ? 'Annuler' : 'إلغاء'}</button>
                          <button
                            disabled={!diagnosticConcern}
                            onClick={handleDiagnosticSubmit}
                            className="px-4 py-1.5 bg-rose-dark text-white rounded-lg disabled:opacity-40"
                          >
                            {lang === 'fr' ? 'Suivant ➜' : 'التالي ➜'}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <p className="font-bold text-green-dark">✦ {lang === 'fr' ? 'Notre Recommandation :' : 'اقتراح الدكتورة المناسب :'}</p>
                        
                        {diagnosticSuggestion === 'slimming' && (
                          <div className="space-y-1">
                            <p className="font-semibold text-charcoal text-sm">{lang === 'fr' ? 'Lifting Colombien & Remodelage Minceur' : 'الرفع الكولومبي وعلاجات التخسيس'}</p>
                            <p className="text-[10px] text-charcoal/70">{lang === 'fr' ? 'Une cure idéale pour drainer la retention d\'eau et rehausser le galbe.' : 'بروتوكول نحت مثالي للحد من تراكم السموم وترطيب الجلد.'}</p>
                          </div>
                        )}
                        {diagnosticSuggestion === 'aesthetic' && (
                          <div className="space-y-1">
                            <p className="font-semibold text-charcoal text-sm">{lang === 'fr' ? 'Médecine Esthétique & Soin Hydrafacial' : 'علاجات البشرة وتنظيف هيدرافيشال'}</p>
                            <p className="text-[10px] text-charcoal/70">{lang === 'fr' ? "Parfait pour exfolier en profondeur et infuser d'acide hyaluronique." : 'ممتاز جداً لتوحيد لون الوجه وامتلاء الخلايا التالفة.'}</p>
                          </div>
                        )}
                        {diagnosticSuggestion === 'wet' && (
                          <div className="space-y-1">
                            <p className="font-semibold text-charcoal text-sm">{lang === 'fr' ? 'Wet Cupping (Hijama Thérapeutique Humide)' : 'الحجامة الرطبة الطبية الدقيقة'}</p>
                            <p className="text-[10px] text-charcoal/70">{lang === 'fr' ? 'Effectuée à l\'aide d\'outils stériles à usage unique pour soulager immédiatement le dos.' : 'يساعد في تنشيط الكريات وامتصاص الدم الفاسد بطرق آمنة.'}</p>
                          </div>
                        )}
                        {diagnosticSuggestion === 'facebody' && (
                          <div className="space-y-1">
                            <p className="font-semibold text-charcoal text-sm">{lang === 'fr' ? 'Soin Visage Prestige & Dry Cupping' : 'عناية الوجه الفاخرة والحجامة الجافة'}</p>
                            <p className="text-[10px] text-charcoal/70">{lang === 'fr' ? 'Idéal pour retrouver une harmonie mentale et décontracter les fascias.' : 'مثالية للعروس والرياضيات للاسترخاء وإعادة الحيوية.'}</p>
                          </div>
                        )}

                        <div className="flex flex-col sm:flex-row gap-2 pt-2">
                          <button
                            onClick={resetDiagnostic}
                            className="w-full py-1.5 border border-charcoal/10 rounded-lg text-charcoal/60 hover:text-charcoal"
                          >
                            {lang === 'fr' ? 'Recommencer' : 'فحص جديد'}
                          </button>
                          <button
                            id="book-recommendation-btn"
                            onClick={() => {
                              const mapping: Record<string, string> = {
                                slimming: 'colombian',
                                aesthetic: 'aesthetic',
                                wet: 'wet',
                                facebody: 'facebody'
                              };
                              handleSelectAndBook(mapping[diagnosticSuggestion || 'aesthetic']);
                              resetDiagnostic();
                            }}
                            className="w-full py-1.5 bg-rose-dark text-white rounded-lg font-bold"
                          >
                            {lang === 'fr' ? 'Réserver ce soin' : 'حجز هذا العلاج'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      </section>
        </>
      )}

      {activePage === 'gallery' && (
        <>
          {/* Before / After & Image Gallery Section */}
          <section id="gallery-section" className="py-20 bg-soft-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-3 mb-10">
            <span className="text-[11px] font-semibold text-rose-dark uppercase bg-rose-accent/15 py-1 px-4 rounded-full border border-rose-accent/20 inline-block tracking-wider">
              {lang === 'fr' ? "Résultats Cliniques & Espaces" : "النتائج الحية ومعرض الصور"}
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-medium text-charcoal tracking-tight">
              {t.galleryTitle}
            </h2>
            <p className="text-sm md:text-base text-charcoal/65 max-w-xl mx-auto">
              {t.gallerySubtitle}
            </p>
          </div>

          {/* Interactive Dual Slider Showpiece (Best item in gallery!) */}
          <div className="mb-16">
            <h3 className="text-lg font-display text-center text-charcoal/70 tracking-widest uppercase mb-6 flex items-center justify-center gap-2">
              <span>✦</span> {lang === 'fr' ? 'Remodelage Corporel : Glisser pour comparer' : 'نتائج الرفع والتخسيس : اسحبي الشريط للمقارنة'} <span>✦</span>
            </h3>
            <div className="max-w-xl mx-auto bg-white p-4 rounded-3xl shadow-xl border border-gold-accent/15">
              <BeforeAfterSlider
                before="https://i.postimg.cc/qMWbsYQS/1.png"
                after="https://i.postimg.cc/kXL1QZwp/2.png"
                beforeLabel={t.galleryBefore}
                afterLabel={t.galleryAfter}
              />
              <p className="text-xs text-center text-charcoal/60 mt-3.5 font-sans leading-relaxed">
                {lang === 'fr' 
                  ? "*Exemple représentatif de réduction cutanée et raffermissement après notre protocole combiné Dina Minceur." 
                  : "*نتائج حقيقية تبين شد وامتلاء الجلد بعد الحصص تحت إشراف الدكتورة."}
              </p>
            </div>
          </div>

          {/* Gallery Category filtering */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8 font-sans">
            <button
              id="gallery-filter-all"
              onClick={() => setActiveGalleryTab('all')}
              className={`px-4.5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${activeGalleryTab === 'all' ? 'bg-rose-dark text-white' : 'bg-white text-charcoal/60 border border-charcoal/10 hover:border-charcoal/30'}`}
            >
              {t.galleryFilterAll}
            </button>
            <button
              id="gallery-filter-center"
              onClick={() => setActiveGalleryTab('center')}
              className={`px-4.5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${activeGalleryTab === 'center' ? 'bg-rose-dark text-white' : 'bg-white text-charcoal/60 border border-charcoal/10 hover:border-charcoal/30'}`}
            >
              🏢 {t.galleryFilterCenter}
            </button>
            <button
              id="gallery-filter-treatment"
              onClick={() => setActiveGalleryTab('treatment')}
              className={`px-4.5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${activeGalleryTab === 'treatment' ? 'bg-rose-dark text-white' : 'bg-white text-charcoal/60 border border-charcoal/10 hover:border-charcoal/30'}`}
            >
              🔬 {t.galleryFilterTreatment}
            </button>
            <button
              id="gallery-filter-before-after"
              onClick={() => setActiveGalleryTab('before-after')}
              className={`px-4.5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${activeGalleryTab === 'before-after' ? 'bg-rose-dark text-white' : 'bg-white text-charcoal/60 border border-charcoal/10 hover:border-charcoal/30'}`}
            >
              📊 {t.galleryFilterBeforeAfter}
            </button>
          </div>

          {/* Sub-filtering for Before/After results with premium elegant tags */}
          <AnimatePresence>
            {activeGalleryTab === 'before-after' && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                animate={{ opacity: 1, height: 'auto', marginBottom: 40 }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                transition={{ duration: 0.3 }}
                className="max-w-4xl mx-auto overflow-hidden animate-none"
              >
                <div className="bg-white/80 backdrop-blur-md rounded-3xl p-5 border border-gold-accent/20 shadow-xs flex flex-col items-center gap-3.5">
                  <span className="text-[10px] tracking-widest font-bold uppercase text-gold-dark font-sans flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-rose-dark/80 animate-ping shrink-0" />
                    {lang === 'fr' ? 'Filtrer les résultats par service' : 'تصفية النتائج حسب الخدمة'}
                  </span>
                  
                  <div className="flex flex-wrap justify-center gap-2 md:gap-3 font-sans">
                    {[
                      { key: 'all', label: t.gallerySubFilterAll },
                      { key: 'aesthetic', label: t.gallerySubFilterAesthetic, emoji: '✨' },
                      { key: 'cupping', label: t.gallerySubFilterCupping, emoji: '🌿' },
                      { key: 'slimming', label: t.gallerySubFilterSlimming, emoji: '📏' },
                      { key: 'lifting', label: t.gallerySubFilterLifting, emoji: '🍑' },
                      { key: 'facebody', label: t.gallerySubFilterFaceBody, emoji: '🌸' }
                    ].map((sub) => {
                      const isActive = activeGallerySubcategory === sub.key;
                      return (
                        <button
                          key={sub.key}
                          id={`gallery-subfilter-${sub.key}`}
                          onClick={() => setActiveGallerySubcategory(sub.key as any)}
                          className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 flex items-center gap-2 cursor-pointer border ${
                            isActive
                              ? 'bg-rose-accent/30 border-rose-dark/50 text-rose-dark font-bold shadow-xs'
                              : 'bg-soft-bg/40 text-charcoal/70 border-gold-accent/15 hover:border-rose-dark/30 hover:text-rose-dark'
                          }`}
                        >
                          {sub.emoji && <span className="text-sm shrink-0">{sub.emoji}</span>}
                          <span>{sub.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout animate-none">
              {filteredGallery.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-xs hover:shadow-lg border border-gold-accent/15 relative flex flex-col justify-between"
                >
                  <div className="aspect-4/3 relative overflow-hidden bg-charcoal/5">
                    {item.category === 'before-after' && item.beforeImage && item.afterImage ? (
                      <div className="w-full h-full" onClick={(e) => e.stopPropagation()}>
                        <BeforeAfterSlider
                          before={item.beforeImage}
                          after={item.afterImage}
                          beforeLabel={t.galleryBefore}
                          afterLabel={t.galleryAfter}
                          className="w-full h-full rounded-none shadow-none border-none aspect-auto"
                        />
                      </div>
                    ) : (
                      <div className="w-full h-full relative cursor-pointer group" onClick={() => setLightboxImage(item.image)}>
                        <img
                          src={item.image}
                          alt={lang === 'ar' && item.titleAr ? item.titleAr : item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <div className="bg-white/95 rounded-full p-3 shadow-md text-rose-dark flex items-center justify-center">
                            <Eye className="w-5 h-5" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className={`p-5 flex-1 flex flex-col justify-between ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                    <div>
                      <p className="text-[9px] uppercase font-bold text-gold-dark tracking-widest font-sans">
                        {item.category === 'center' 
                          ? (lang === 'ar' ? 'المركز' : 'Le Centre') 
                          : item.category === 'before-after' 
                          ? (lang === 'ar' ? 'النتائج قبل/بعد' : 'Résultats') 
                          : (lang === 'ar' ? 'العلاجات' : 'Soins')}
                      </p>
                      <h4 className="text-base font-medium font-serif text-charcoal mt-1 line-clamp-1">
                        {lang === 'ar' && item.titleAr ? item.titleAr : item.title}
                      </h4>
                      {(item.desc || item.descAr) && (
                        <p className="text-xs text-charcoal/60 mt-1.5 font-sans line-clamp-2">
                          {lang === 'ar' && item.descAr ? item.descAr : item.desc}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>
        </>
      )}

      {activePage === 'testimonials' && (
        <>
          {/* Testimonials Section (Avis clients) */}
          <section id="testimonials-section" className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-3 mb-12">
            <span className="text-[11px] font-semibold text-rose-dark uppercase bg-rose-accent/15 py-1 px-4 rounded-full border border-rose-accent/20 inline-block tracking-wider">
              {lang === 'fr' ? "Témoignages de nos patientes" : "شهادات حية تزيد الثقة"}
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-medium text-charcoal tracking-tight">
              {t.testimonialsTitle}
            </h2>
            <p className="text-sm md:text-base text-charcoal/65 max-w-xl mx-auto">
              {t.testimonialsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((test) => (
              <div
                key={test.id}
                className={`bg-soft-bg/50 border border-gold-accent/15 rounded-3xl p-6 md:p-8 space-y-4 hover:border-gold-accent transition-all flex flex-col justify-between ${lang === 'ar' ? 'text-right' : 'text-left'}`}
              >
                <div className="space-y-4">
                  {/* Rating with stars */}
                  <div className={`flex items-center gap-1 ${lang === 'ar' ? 'justify-end' : 'justify-start'}`}>
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  
                  {/* Review Text */}
                  <p className="text-sm md:text-base text-charcoal/85 leading-relaxed italic font-sans">
                    "{test.text}"
                  </p>
                </div>

                <div className={`flex items-center gap-3 pt-4 border-t border-charcoal/5 mt-4 ${lang === 'ar' ? 'flex-row-reverse text-right' : 'text-left'}`}>
                  {/* Avatar circle with name characters */}
                  <div className="w-10 h-10 rounded-full bg-rose-accent/30 text-rose-dark font-sans font-bold flex items-center justify-center text-sm shadow-xs border border-rose-accent/20 shrink-0">
                    {test.name.charAt(0)}
                  </div>
                  <div className="font-sans text-xs">
                    <p className="font-bold text-charcoal">{test.name}</p>
                    <div className="flex items-center gap-2 mt-0.5 text-charcoal/60">
                      <span>{test.location}</span>
                      <span>•</span>
                      <span className="text-[10px] text-rose-dark font-semibold bg-rose-accent/10 py-0.5 px-2 rounded-md">{test.service}</span>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>

          <div className="text-center pt-10">
            <p className="text-xs text-charcoal/50 font-sans">
              ★ {lang === 'fr' ? "Note moyenne : 4.9/5 basée sur plus de 130 avis clients réels." : "التقييم العام 4.9/5 بناء على أكثر من 130 زبونة حقيقية."}
            </p>
          </div>

        </div>
      </section>
        </>
      )}

      {/* Reservation section */}
      <section className="py-20 bg-linear-to-b from-white to-luxury-pink/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ReservationForm
            lang={lang}
            preselectedServiceId={preselectedServiceId}
            onClearPreselection={() => setPreselectedServiceId('')}
          />
        </div>
      </section>

      {/* Contact Panel & Interactive map embed */}
      <section id="contact-section" className="py-20 bg-white border-t border-gold-accent/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-3 mb-12">
            <span className="text-[11px] font-semibold text-rose-dark uppercase bg-rose-accent/15 py-1 px-4 rounded-full border border-rose-accent/20 inline-block tracking-wider">
              {lang === 'fr' ? 'Fiches Pratiques & Contact' : 'معلومات الوصول والعنوان'}
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-medium text-charcoal tracking-tight">
              {t.contactTitle}
            </h2>
            <p className="text-sm md:text-base text-charcoal/65 max-w-xl mx-auto">
              {t.contactSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            
            {/* Hours card */}
            <div className={`p-6 rounded-2xl bg-soft-bg border border-gold-accent/15 flex flex-col justify-between font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
              <div className={`flex items-center gap-3 mb-4 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                <div className="w-10 h-10 rounded-full bg-rose-accent/20 text-rose-dark flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-charcoal text-sm">{t.contactHours}</h4>
              </div>
              <div>
                <p className="text-xs text-charcoal/70 mt-1">{t.contactDaily}</p>
                <p className="text-[10px] text-rose-dark font-medium mt-2">{lang === 'fr' ? 'Uniquement sur rendez-vous individuel' : 'الحصص بالموعد الفردي المسبق لضمان الخصوصية'}</p>
              </div>
            </div>

            {/* Address card */}
            <div className={`p-6 rounded-2xl bg-soft-bg border border-gold-accent/15 flex flex-col justify-between font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
              <div className={`flex items-center gap-3 mb-4 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                <div className="w-10 h-10 rounded-full bg-rose-accent/20 text-rose-dark flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-charcoal text-sm">{t.contactAddressTitle}</h4>
              </div>
              <div>
                <p className="text-xs text-charcoal/70 mt-1">{t.contactAddressText}</p>
                <p className="text-[10px] text-gold-dark font-medium mt-2">{lang === 'fr' ? 'Cadre confidentiel, espace haut de gamme avec parking privé' : 'أعلى درجات الرفاهية والخصوصية، مع توفر مرآب سيارات خاص مريح'}</p>
              </div>
            </div>

            {/* Instagram Social links */}
            <div className={`p-6 rounded-2xl bg-soft-bg border border-gold-accent/15 flex flex-col justify-between font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
              <div className={`flex items-center gap-3 mb-4 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                <div className="w-10 h-10 rounded-full bg-rose-accent/20 text-rose-dark flex items-center justify-center shrink-0">
                  <Instagram className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-charcoal text-sm">{t.contactSocials}</h4>
              </div>
              <div>
                <p className="text-xs text-charcoal/60">{lang === 'fr' ? 'Rejoignez notre communauté' : 'تابعي بروتوكولاتنا يومياً'}</p>
                <div className={`flex mt-3 ${lang === 'ar' ? 'justify-end' : ''}`}>
                  <a
                    href="https://www.instagram.com/centre_dina__minceur_?utm_source=qr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-1.5 px-4 bg-white hover:bg-rose-accent hover:text-white transition-all text-charcoal text-xs font-semibold rounded-lg border border-charcoal/10 flex items-center gap-1.5 cursor-pointer"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>@centre_dina__minceur_</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Instant CTAs card */}
            <div className={`bg-[#FFFBF2] p-6 rounded-2xl border-2 border-gold-accent relative overflow-hidden flex flex-col justify-between shadow-sm text-charcoal font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
              <div className="relative z-10 space-y-1.5">
                <p className="text-[10px] font-bold text-gold-accent uppercase">{lang === 'fr' ? "Contact Direct" : "الاتصال المباشر"}</p>
                <h4 className="text-lg font-bold text-charcoal">+212 707-031618</h4>
                <div className={`flex items-center gap-1 text-[11px] font-medium text-charcoal/80 hover:text-gold-dark transition-colors ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Mail className="w-3.5 h-3.5 text-gold-accent shrink-0" />
                  <a href="mailto:kenizakenouz82@gmail.com" className="hover:underline">kenizakenouz82@gmail.com</a>
                </div>
                <p className="text-[11px] text-charcoal/60">{lang === 'fr' ? "Fès — 2XCQ+PWP (Cadre Confidentiel & Espace Haut de Gamme)" : "فاس — 2XCQ+PWP (مكان هادئ، مريح ومعقم بالكامل)"}</p>
              </div>
              <div className={`flex gap-2 mt-4 relative z-10 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                <button
                  onClick={() => scrollTo('booking-section')}
                  className="py-2 px-3 bg-rose-dark hover:bg-rose-accent text-white transition-colors font-bold text-[10px] rounded-full flex items-center gap-1 cursor-pointer shadow-xs"
                >
                  <CalendarCheck2 className="w-3.5 h-3.5 text-white" />
                  <span>{lang === 'fr' ? 'Réserver un soin' : 'احجزي الآن'}</span>
                </button>
                <a
                  href="tel:+212707031618"
                  className="py-2 px-3 bg-gold-accent hover:bg-gold-dark text-white transition-colors font-bold text-[10px] rounded-full flex items-center gap-1 cursor-pointer"
                >
                  <Phone className="w-3 h-3" />
                  <span>{lang === 'fr' ? 'Appeler' : 'اتصال'}</span>
                </a>
              </div>
              <div className="absolute right-[-10px] bottom-[-10px] opacity-10 pointer-events-none">
                <svg className="w-16 h-16 fill-gold-accent" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
              </div>
            </div>

          </div>

          {/* Google Maps Location Embed */}
          <div className="mt-12 bg-white p-4 rounded-3xl border border-gold-accent/15 shadow-sm max-w-5xl mx-auto overflow-hidden">
            <div className={`flex flex-col md:flex-row justify-between items-center mb-4 px-2 gap-2 ${lang === 'ar' ? 'md:flex-row-reverse text-right' : 'text-left'}`}>
              <div className="space-y-1">
                <h4 className="font-serif text-lg font-semibold text-charcoal">
                  {lang === 'fr' ? 'Notre Cabinet' : 'مقر عيادتنا'}
                </h4>
                <p className="text-xs text-charcoal/60">
                  {lang === 'fr' 
                    ? '2XCQ+PWP, Fès — Prenez soin de vous dans un cadre haut de gamme' 
                    : '2XCQ+PWP، فاس — نرحب بكم في فضاء راقٍ ومريح مجهز بالكامل'}
                </p>
              </div>
              <a 
                href="https://maps.google.com/?q=2XCQ%2BPWP,+F%C3%A8s"
                target="_blank" 
                rel="noopener noreferrer"
                className="py-1.5 px-4 bg-gold-accent hover:bg-gold-dark text-white rounded-full text-xs font-semibold cursor-pointer transition-all flex items-center gap-1.5 shrink-0"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>{lang === 'fr' ? 'Ouvrir sur Google Maps' : 'فتح في خرائط Google'}</span>
              </a>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-gold-accent/10">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d161.63865769616623!2d-5.0105392726472795!3d34.02163151826719!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd9f8b484d445777%3A0xd7c18c05b5f4d811!2zMlhDUStQV1AsIEbDqHM!5e1!3m2!1sen!2sma!4v1782022738193!5m2!1sen!2sma" 
                width="100%" 
                height="400" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-xl"
              ></iframe>
            </div>
          </div>

        </div>
      </section>

      {/* Trust Badges Certificate section */}
      <section className="bg-soft-bg border-t border-charcoal/5 py-12 text-center text-xs font-sans text-charcoal/60">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <ShieldAlert className="w-8 h-8 text-gold-dark mx-auto" />
          <p className="max-w-2xl mx-auto leading-relaxed">
            {lang === 'fr' 
              ? "Avis de responsabilité : Les prestations délivées de médecine esthétique mineure font l'objet d'un suivi strict et sont de nature non chirurgicale. Les flacons de Hijama sont garantis d'origine médicale certifiés à usage unique, ouverts devant le client et évacués suivant les normes sanitaires d'élimination des déchets médicaux."
              : "تنبيه صحي : كافة جلسات الطب التجميلي غير جراحي وتخضع للفحص الدقيق من د. كنزة شجاع. جميع كؤوس وأدوات الحجامة الرطبة معقمة وتستعمل لمرة واحدة ويتم التخلص منها وفقاً لبروتوكولات التخلص من النفايات الطبية لوزارة الصحة المغربية."}
          </p>
        </div>
      </section>

      {/* Client Reviews Section (Dynamic Firestore) */}
      {activePage === 'home' && (
        <ClientReviews lang={lang} />
      )}

      {/* Elegant Footer */}
      <footer className="bg-charcoal text-white/90 py-12 border-t-2 border-gold-accent font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            
            {/* Left */}
            <div className="space-y-3">
              <h4 className="font-display font-medium text-lg text-white tracking-widest uppercase">
                centre Dina minceur
              </h4>
              <p className="text-[11px] text-rose-accent/90 uppercase tracking-widest font-semibold font-sans">
                nutritionniste - soin amincissement
              </p>
              <p className="text-xs text-white/60 max-w-sm">
                {lang === 'fr' 
                  ? "Votre espace bien-être et beauté à Casablanca. Soins thérapeutiques traditionnels et esthétique médicale sous cadre certifié."
                  : "مساحتك المتكاملة للعناية والتجميل بالدار البيضاء. حصص استشفائية وعلاجات تجميلية آمنة مائة بالمائة."}
              </p>
            </div>

            {/* Middle links */}
            <div className="space-y-3 font-sans text-xs">
              <h5 className="font-semibold text-rose-accent uppercase tracking-wider">
                {lang === 'fr' ? 'Savoir-Faire' : 'روابط سريعة'}
              </h5>
              <div className="grid grid-cols-2 gap-2 text-white/70">
                <button onClick={() => scrollTo('services-section')} className="hover:text-white hover:underline transition-colors block text-left-rtl">
                  {lang === 'fr' ? 'Hijama Humide' : 'حجامة رطبة'}
                </button>
                <button onClick={() => scrollTo('services-section')} className="hover:text-white hover:underline transition-colors block text-left-rtl">
                  {lang === 'fr' ? 'Lifting Colombien' : 'الرفع الكولومبي'}
                </button>
                <button onClick={() => scrollTo('services-section')} className="hover:text-white hover:underline transition-colors block text-left-rtl">
                  {lang === 'fr' ? 'Soins Minceur' : 'تخسيس القوام'}
                </button>
                <button onClick={() => scrollTo('services-section')} className="hover:text-white hover:underline transition-colors block text-left-rtl">
                  {lang === 'fr' ? 'Hydrafacial' : 'تنظيف هيدرافيشال'}
                </button>
              </div>
            </div>

            {/* Right Contact details */}
            <div className="space-y-3 font-sans text-xs">
              <h5 className="font-semibold text-rose-accent uppercase tracking-wider">
                {lang === 'fr' ? 'Contact Direct' : 'حجز سريع'}
              </h5>
              <p className="text-white/60">📍 2XCQ+PWP, Fès 30050, Maroc</p>
              <p className="text-white/60">📞 WhatsApp: +212 707-031618</p>
              <p className="text-white/60 flex items-center justify-center sm:justify-start gap-1">
                <span>✉️ Email:</span>
                <a href="mailto:kenizakenouz82@gmail.com" className="hover:text-white transition-colors underline decoration-rose-accent/45">
                  kenizakenouz82@gmail.com
                </a>
              </p>

            </div>

          </div>

          <div className="border-t border-white/10 mt-10 pt-6 text-center text-[11px] text-white/50 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p>
              © {new Date().getFullYear()} centre Dina minceur - nutritionniste soin amincissement. Tous droits réservés.
            </p>
            <p className="flex items-center gap-1.5 justify-center">
              <span>🩺 {lang === 'fr' ? 'Soin Propre par Dr. Kenza Choujaae' : 'إشراف طبي وصحي معتمد'}</span>
            </p>
          </div>
        </div>
      </footer>

      {/* Global Interactive Gallery Image Lightbox Popup */}
      <AnimatePresence>
        {lightboxImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxImage(null)}
              className="absolute inset-0 bg-charcoal/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-4xl max-h-[85vh] bg-transparent rounded-2xl overflow-hidden z-10 flex flex-col justify-center"
            >
              <img
                src={lightboxImage}
                alt="Zoom"
                className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl border-2 border-white/20"
                referrerPolicy="no-referrer"
              />
              <div className="flex justify-between items-center text-white/80 py-3 text-xs font-sans px-1">
                <span>centre Dina minceur - nutritionniste soin amincissement, Casablanca</span>
                <button
                  id="close-lightbox-btn"
                  onClick={() => setLightboxImage(null)}
                  className="px-4 py-1.5 bg-white/15 hover:bg-white/25 text-white rounded-full transition-all cursor-pointer"
                >
                  {lang === 'fr' ? 'Fermer' : 'إغلاق'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Single Prestation Detail Modal */}
      <ServiceDetailModal
        service={selectedService}
        isOpen={isServiceModalOpen}
        onClose={() => setIsServiceModalOpen(false)}
        lang={lang}
        onBookNow={handleSelectAndBook}
      />

    </div>
  );
}
