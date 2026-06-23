/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, User, Phone, FileText, CheckCircle2, Trash2, CalendarCheck, MessageCircle } from 'lucide-react';
import { Reservation, Service, Language } from '../types';
import { TRANSLATIONS, SERVICES, TIME_SLOTS, buildWhatsAppLink } from '../data';

interface ReservationFormProps {
  lang: Language;
  preselectedServiceId: string;
  onClearPreselection: () => void;
}

export default function ReservationForm({
  lang,
  preselectedServiceId,
  onClearPreselection,
}: ReservationFormProps) {
  const t = TRANSLATIONS[lang];
  const servicesList = Object.values(SERVICES[lang]);

  // Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [notes, setNotes] = useState('');

  // Local Storage Bookings History
  const [history, setHistory] = useState<Reservation[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [lastSubmitted, setLastSubmitted] = useState<Reservation | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [deleteConfirmIdx, setDeleteConfirmIdx] = useState<number | null>(null);

  // Sync preselected service from modal or general action
  useEffect(() => {
    if (preselectedServiceId) {
      setSelectedService(preselectedServiceId);
      // scroll to form
      const el = document.getElementById('booking-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [preselectedServiceId]);

  // Pull booking history from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('dina_minceur_reservations');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (err) {
        console.error('Error parsing booking history:', err);
      }
    }
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !selectedService || !date || !timeSlot) {
      setFormError(lang === 'fr' ? 'Veuillez remplir tous les champs obligatoires.' : 'يرجى ملء كافة الخانات الإجبارية.');
      return;
    }

    setFormError(null);

    // Capture service title
    const svcObj = servicesList.find((s) => s.id === selectedService);
    const serviceTitle = svcObj ? svcObj.title : selectedService;

    const newReservation: Reservation = {
      name,
      phone,
      service: serviceTitle,
      date,
      timeSlot,
      notes,
    };

    // Update local history
    const updatedHistory = [newReservation, ...history];
    setHistory(updatedHistory);
    localStorage.setItem('dina_minceur_reservations', JSON.stringify(updatedHistory));

    // Save as last submitted & display success overlay
    setLastSubmitted(newReservation);
    setShowSuccess(true);

    // Reset Form
    setName('');
    setPhone('');
    setSelectedService('');
    setDate('');
    setTimeSlot('');
    setNotes('');
    onClearPreselection();
  };

  return (
    <div id="booking-section" className="space-y-12 bg-white p-6 md:p-12 rounded-3xl shadow-xl border border-gold-accent/10 max-w-4xl mx-auto">
      <div className={`text-center space-y-3 ${lang === 'ar' ? 'rtl' : ''}`}>
        <span className="text-[11px] font-semibold text-rose-dark uppercase bg-rose-accent/15 py-1 px-4 rounded-full border border-rose-accent/20 inline-block tracking-wider">
          {lang === 'fr' ? 'Agenda & Réservation' : 'جدول المواعيد'}
        </span>
        <h3 className="text-3xl md:text-4xl font-display font-medium text-charcoal tracking-tight">
          {t.bookingTitle}
        </h3>
        <p className="text-sm md:text-base text-charcoal/65 max-w-xl mx-auto">
          {t.bookingSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left column: Form */}
        <form onSubmit={handleSubmit} className={`lg:col-span-12 space-y-6 ${lang === 'ar' ? 'rtl text-right' : 'text-left'}`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-charcoal/70 block flex items-center gap-1.5 justify-start">
                <User className="w-3.5 h-3.5 text-rose-dark" />
                <span>{t.formName} *</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'fr' ? 'Ex: Amina Alami' : 'مثال: أمينة العلمي'}
                className="w-full bg-soft-bg/60 border border-charcoal/10 rounded-xl px-4 py-3 text-sm focus:border-rose-accent focus:bg-white focus:outline-hidden transition-all text-charcoal"
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-charcoal/70 block flex items-center gap-1.5 justify-start">
                <Phone className="w-3.5 h-3.5 text-rose-dark" />
                <span>{t.formPhone} *</span>
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={lang === 'fr' ? 'Ex: 06 60 00 00 00' : 'مثال: 0660000000'}
                className="w-full bg-soft-bg/60 border border-charcoal/10 rounded-xl px-4 py-3 text-sm focus:border-rose-accent focus:bg-white focus:outline-hidden transition-all text-charcoal"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Service Select */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-charcoal/70 block flex items-center gap-1.5 justify-start">
                <CalendarCheck className="w-3.5 h-3.5 text-rose-dark" />
                <span>{t.formService} *</span>
              </label>
              <select
                required
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full bg-soft-bg/60 border border-charcoal/10 rounded-xl px-4 py-3 text-sm focus:border-rose-accent focus:bg-white focus:outline-hidden transition-all text-charcoal cursor-pointer"
              >
                <option value="">{t.formSelectDefault}</option>
                {servicesList.map((svc) => (
                  <option key={svc.id} value={svc.id}>
                    {svc.title} ({svc.duration})
                  </option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-charcoal/70 block flex items-center gap-1.5 justify-start">
                <Calendar className="w-3.5 h-3.5 text-rose-dark" />
                <span>{t.formDate} *</span>
              </label>
              <input
                type="date"
                required
                value={date}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-soft-bg/60 border border-charcoal/10 rounded-xl px-4 py-3 text-sm focus:border-rose-accent focus:bg-white focus:outline-hidden transition-all text-charcoal cursor-pointer"
              />
            </div>

            {/* Time Slot */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-charcoal/70 block flex items-center gap-1.5 justify-start">
                <Clock className="w-3.5 h-3.5 text-rose-dark" />
                <span>{t.formTime} *</span>
              </label>
              <select
                required
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full bg-soft-bg/60 border border-charcoal/10 rounded-xl px-4 py-3 text-sm focus:border-rose-accent focus:bg-white focus:outline-hidden transition-all text-charcoal cursor-pointer"
              >
                <option value="">{lang === 'fr' ? 'Sélectionner l\'heure...' : 'اختر التوقيت المناسب...'}</option>
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Optional Notes */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-charcoal/70 block flex items-center gap-1.5 justify-start">
              <FileText className="w-3.5 h-3.5 text-rose-dark" />
              <span>{t.formNotes}</span>
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={lang === 'fr' ? "Précisez si vous avez des contre-indications, des préférences, ou si c'est pour un événement..." : 'اكتبي هنا إن كنت تعانين من أية حساسية أو مشاكل صحية معينة...'}
              rows={3}
              className="w-full bg-soft-bg/60 border border-charcoal/10 rounded-xl px-4 py-3 text-sm focus:border-rose-accent focus:bg-white focus:outline-hidden transition-all text-charcoal"
            />
          </div>

          {formError && (
            <p className="text-xs text-rose-600 font-semibold mb-2">{formError}</p>
          )}

          {/* Custom CTA */}
          <div className="pt-2">
            <button
              id="submit-booking-btn"
              type="submit"
              className="w-full py-4 bg-linear-to-r from-rose-dark to-rose-accent text-white font-medium text-base rounded-full shadow-lg hover:shadow-xl hover:from-rose-dark hover:to-rose-dark/95 transition-all transform hover:-translate-y-0.5 active:scale-98 flex items-center justify-center gap-3 cursor-pointer text-center"
            >
              <span>{t.formSubmit}</span>
              <MessageCircle className="w-5 h-5 fill-white text-rose-dark" />
            </button>
          </div>
        </form>
      </div>

      {/* History panel inside same layout */}
      {history.length > 0 && (
        <div className="pt-8 border-t border-charcoal/5 space-y-4 text-left-rtl">
          <h4 className={`text-base font-semibold text-charcoal flex items-center gap-2 ${lang === 'ar' ? 'flex-row-reverse text-right' : 'text-left'}`}>
            <CheckCircle2 className="w-4 h-4 text-green-dark" />
            <span>{t.bookingSavedHistory} ({history.length})</span>
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {history.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-soft-bg/70 border border-charcoal/5 flex justify-between items-center text-sm shadow-xs"
              >
                <div className={`${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                  <p className="font-semibold text-charcoal">{item.service}</p>
                  <p className="text-xs text-charcoal/60 mt-0.5 font-sans">
                    📅 {item.date} | ⏰ {item.timeSlot}
                  </p>
                  <p className="text-xs text-rose-dark font-medium mt-1 font-sans">
                    👤 {item.name} ({item.phone})
                  </p>
                </div>
                {deleteConfirmIdx === idx ? (
                  <div className="flex gap-1.5 shrink-0 ml-3">
                    <button
                      id={`confirm-delete-${idx}`}
                      type="button"
                      onClick={() => {
                        const updated = history.filter((_, i) => i !== idx);
                        setHistory(updated);
                        localStorage.setItem('dina_minceur_reservations', JSON.stringify(updated));
                        setDeleteConfirmIdx(null);
                      }}
                      className="px-2.5 py-1.5 bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold rounded-lg transition-colors cursor-pointer font-sans"
                    >
                      {lang === 'fr' ? 'Confirmer' : 'تأكيد'}
                    </button>
                    <button
                      id={`cancel-delete-${idx}`}
                      type="button"
                      onClick={() => setDeleteConfirmIdx(null)}
                      className="px-2.5 py-1.5 bg-charcoal/10 hover:bg-charcoal/20 text-charcoal/65 text-[10px] font-bold rounded-lg transition-colors cursor-pointer font-sans"
                    >
                      {lang === 'fr' ? 'Annuler' : 'تراجع'}
                    </button>
                  </div>
                ) : (
                  <button
                    id={`delete-booking-${idx}`}
                    type="button"
                    onClick={() => setDeleteConfirmIdx(idx)}
                    className="p-2 bg-rose-dark/10 hover:bg-rose-dark/25 text-rose-dark rounded-full transition-colors shrink-0 cursor-pointer ml-3 font-sans"
                    title="Annuler"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Success Dialog Modal */}
      <AnimatePresence>
        {showSuccess && lastSubmitted && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSuccess(false)}
              className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-2xl border border-rose-accent/20 relative z-10 text-center space-y-6"
            >
              <div className="w-16 h-16 bg-green-accent/20 text-green-dark rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-9 h-9 stroke-[2.5]" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-display font-medium text-charcoal">
                  {t.bookingSuccessTitle}
                </h3>
                <p className="text-sm text-charcoal/70 leading-relaxed font-sans">
                  {t.bookingSuccessMsg
                    .replace('{name}', lastSubmitted.name)
                    .replace('{service}', lastSubmitted.service)
                    .replace('{date}', lastSubmitted.date)
                    .replace('{time}', lastSubmitted.timeSlot)}
                </p>
              </div>

              {/* Direct Booking summary card */}
              <div className="bg-soft-bg p-4 rounded-xl border border-charcoal/5 text-left text-xs text-charcoal/75 space-y-1 my-3 font-sans">
                <div className="flex justify-between">
                  <span className="font-semibold">{lang === 'fr' ? 'Nom :' : 'الاسم :'}</span>
                  <span>{lastSubmitted.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">{lang === 'fr' ? 'Prestation :' : 'الخدمة :'}</span>
                  <span className="text-right max-w-[70%] truncate font-medium">{lastSubmitted.service}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">{lang === 'fr' ? 'Date & Heure :' : 'التاريخ والتوقيت :'}</span>
                  <span>{lastSubmitted.date} @ {lastSubmitted.timeSlot}</span>
                </div>
                {lastSubmitted.notes && (
                  <div className="border-t border-charcoal/5 pt-1.5 mt-1 text-charcoal/60 text-right-rtl">
                    <span className="font-semibold">{lang === 'fr' ? 'Note : ' : 'ملاحظة : '}</span>
                    <span>{lastSubmitted.notes}</span>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <a
                  href={buildWhatsAppLink(lastSubmitted, lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 bg-linear-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-medium text-sm rounded-full shadow-lg hover:shadow-xl transition-all font-sans cursor-pointer animate-pulse hover:animate-none"
                >
                  <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
                  <span>{t.bookingSuccessCta}</span>
                </a>

                <button
                  id="dismiss-success-btn"
                  onClick={() => setShowSuccess(false)}
                  className="text-xs text-charcoal/50 hover:text-charcoal transition-colors underline block mx-auto py-1 font-sans cursor-pointer"
                >
                  {lang === 'fr' ? 'Fermer cette fenêtre' : 'إغلاق هذه النافذة'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
