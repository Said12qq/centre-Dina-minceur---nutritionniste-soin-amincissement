/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Clock, ShieldCheck, HeartPulse } from 'lucide-react';
import { Service, Language } from '../types';
import { TRANSLATIONS } from '../data';

interface ServiceDetailModalProps {
  service: Service | null;
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onBookNow: (serviceId: string) => void;
}

export default function ServiceDetailModal({
  service,
  isOpen,
  onClose,
  lang,
  onBookNow,
}: ServiceDetailModalProps) {
  if (!service) return null;

  const t = TRANSLATIONS[lang];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-gold-accent/20 z-10 flex flex-col max-h-[90vh]"
          >
            {/* Elegant Header with Gradient Accent */}
            <div className="bg-linear-to-r from-luxury-pink via-white to-medical-green p-6 border-b border-gold-accent/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-rose-accent/20 flex items-center justify-center text-rose-dark shadow-xs">
                  <HeartPulse className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-rose-dark bg-rose-accent/15 px-2.5 py-1 rounded-full border border-rose-accent/20">
                    {service.category === 'medical' 
                      ? (lang === 'fr' ? 'Soin Médicalisé' : 'علاج طبي')
                      : service.category === 'slimming'
                      ? (lang === 'fr' ? 'Minceur & Silhouette' : 'تخسيس ونحت')
                      : (lang === 'fr' ? 'Beauté & Éclat' : 'جمال ونضارة')}
                  </span>
                </div>
              </div>
              <button
                id="close-modal-btn"
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-charcoal/5 border border-charcoal/10 flex items-center justify-center text-charcoal/60 hover:text-charcoal hover:bg-charcoal/10 transition-colors"
                aria-label="Fermer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1 text-right-rtl">
              <div className={`${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                <h3 className="text-2xl md:text-3xl font-display font-medium text-charcoal tracking-tight">
                  {service.title}
                </h3>
                
                <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-charcoal/70">
                  <div className="flex items-center gap-1.5 bg-gold-light/40 py-1 px-3 rounded-lg text-gold-dark font-medium border border-gold-accent/20">
                    <Clock className="w-4 h-4" />
                    <span>{service.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-rose-accent/15 py-1 px-3 rounded-lg text-rose-dark font-semibold border border-rose-accent/20">
                    <span>🏷️ {service.price}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-green-accent/10 py-1 px-3 rounded-lg text-green-dark border border-green-accent/20">
                    <ShieldCheck className="w-4 h-4" />
                    <span>{lang === 'fr' ? "Par Infirmière Diplômée" : 'بإشراف الممرضة المعتمدة'}</span>
                  </div>
                </div>
              </div>

              {/* Long Description */}
              <div className={`p-5 rounded-2xl bg-soft-bg/80 border border-charcoal/5 leading-relaxed text-charcoal/85 ${lang === 'ar' ? 'text-right' : 'text-left font-sans'}`}>
                <p className="text-base">{service.longDesc}</p>
              </div>

              {/* Benefits Section */}
              <div className="space-y-3">
                <h4 className={`text-sm font-semibold text-gold-dark tracking-wider uppercase ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                  {lang === 'fr' ? "Bénéfices & Résultats Attendus" : "الفوائد والنتائج المتوقعة"}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {service.benefits.map((benefit, idx) => (
                    <div
                      key={idx}
                      className={`flex gap-3 p-3.5 bg-white rounded-xl border border-charcoal/5 shadow-xs items-start ${lang === 'ar' ? 'flex-row-reverse text-right' : 'text-left'}`}
                    >
                      <div className="mt-0.5 shrink-0 w-5 h-5 rounded-full bg-green-accent/20 flex items-center justify-center text-green-dark">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <span className="text-sm font-medium text-charcoal/90">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Elegant Footer Action */}
            <div className="p-6 bg-soft-bg border-t border-gold-accent/10 flex flex-col sm:flex-row gap-3 items-center justify-between">
              <div className="text-xs text-charcoal/50 flex items-center gap-1">
                <span>⭐ centre Dina minceur - nutritionniste soin amincissement</span>
              </div>
              <button
                id="modal-book-action-btn"
                onClick={() => {
                  onBookNow(service.id);
                  onClose();
                }}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-rose-dark hover:bg-rose-dark/95 text-white font-medium shadow-md hover:shadow-lg transition-all active:scale-98 transform duration-150 flex items-center justify-center gap-2 cursor-pointer font-sans"
              >
                {t.serviceBookCta}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
