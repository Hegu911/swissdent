'use client';

import { useState, useMemo, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CalendarDays, Clock, User, Phone, CheckCircle2, Loader2, ChevronLeft, ChevronRight, Award, GraduationCap } from 'lucide-react';
import { useClinic } from '@/context/clinic-context';
import { getMinBookingDate, getMaxBookingDate } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

const fallbackImg = (id: string) => `https://i.pravatar.cc/300?u=${id}`;

export function RegistrationSection() {
  const { doctors, getAvailableSlots, addAppointment, getDoctorSchedules } = useClinic();
  const activeDoctors = useMemo(() => doctors.filter((d) => d.isActive).sort((a, b) => a.order - b.order), [doctors]);

  const [step, setStep] = useState<'doctor' | 'datetime' | 'info' | 'done'>('doctor');
  const [selectedDoctorId, setSelectedDoctorId] = useState('');
  const [viewMonth, setViewMonth] = useState(() => new Date().getMonth());
  const [viewYear, setViewYear] = useState(() => new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const selectedDoctor = activeDoctors.find((d) => d.id === selectedDoctorId);
  const slots = selectedDoctorId && selectedDate ? getAvailableSlots(selectedDoctorId, selectedDate) : [];
  const schedules = selectedDoctorId ? getDoctorSchedules(selectedDoctorId) : [];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();

  const minDate = new Date(getMinBookingDate() + 'T12:00:00');
  const maxDate = new Date(getMaxBookingDate() + 'T12:00:00');

  const calendarDays = useMemo(() => {
    const days: { date: string; day: number; disabled: boolean; full: boolean }[] = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const dateObj = new Date(viewYear, viewMonth, d);
      const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const isBeforeMin = dateObj < new Date(minDate.getTime() - 86400000);
      const isAfterMax = dateObj > maxDate;
      const dayOfWeek = dateObj.getDay() === 0 ? 7 : dateObj.getDay();
      const hasSchedule = schedules.some((s) => s.dayOfWeek === dayOfWeek);
      const daySlots = hasSchedule && selectedDoctorId ? getAvailableSlots(selectedDoctorId, dateStr) : [];
      const allBooked = daySlots.length > 0 && daySlots.every((s) => !s.available);
      const disabled = isBeforeMin || isAfterMax || !hasSchedule || daySlots.length === 0;
      days.push({ date: dateStr, day: d, disabled, full: allBooked });
    }
    return days;
  }, [daysInMonth, viewYear, viewMonth, minDate, maxDate, schedules, selectedDoctorId, getAvailableSlots]);

  const availableSlots = slots.filter((s) => s.available);
  const bookedSlots = slots.filter((s) => !s.available);

  const handleSubmit = async () => {
    if (!selectedDoctorId || !selectedDate || !selectedTime || !patientName || !patientPhone) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));
    addAppointment({ doctorId: selectedDoctorId, date: selectedDate, time: selectedTime, patientName, patientPhone });
    setSubmitting(false);
    setStep('done');
  };

  const reset = () => {
    setStep('doctor');
    setSelectedDoctorId('');
    setSelectedDate('');
    setSelectedTime('');
    setPatientName('');
    setPatientPhone('');
  };

  if (step === 'done') {
    return (
      <section id="qeydiyyat" className="relative py-24 sm:py-32 bg-gradient-to-b from-black via-luxury-900 to-black">
        <div className="mx-auto max-w-lg px-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <Card className="glass-card text-center border-brand-red/10">
              <CardContent className="p-10">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-red/10">
                  <CheckCircle2 className="h-8 w-8 text-brand-red" />
                </div>
                <h3 className="mb-2 text-xl font-heading font-bold text-white">Qeydiyyat Təsdiqləndi!</h3>
                <p className="mb-2 text-sm text-white/50">
                  {selectedDoctor?.name} — {(() => { const d = new Date(selectedDate + 'T12:00:00'); return `${d.getDate()} ${['Yan','Feb','Mar','Apr','May','İyn','İyl','Avq','Sen','Okt','Noy','Dek'][d.getMonth()]}`; })()} saat {selectedTime}
                </p>
                <p className="mb-6 text-xs text-white/30">
                  Təsdiq {patientPhone} nömrəsinə göndəriləcək
                </p>
                <Button className="bg-brand-red hover:bg-red-600 text-white" onClick={reset}>Yeni Qeydiyyat</Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    );
  }

  const monthNames = ['Yan','Feb','Mar','Apr','May','İyn','İyl','Avq','Sen','Okt','Noy','Dek'];
  const dayHeaders = ['B','E','Ç','C','C','Ş','B'];

  return (
    <section id="qeydiyyat" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-luxury-900 to-black pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-red/5 to-transparent pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center mb-16"
        >
          <span className="mb-4 inline-block rounded-full border border-brand-red/20 bg-brand-red/10 px-4 py-1.5 text-xs font-medium text-brand-red tracking-wider uppercase">
            Qeydiyyat
          </span>
          <h2 className="text-4xl font-heading font-bold tracking-tight sm:text-5xl text-white">
            Ziyarətinizi{' '}
            <span className="text-gradient">Planlaşdırın</span>
          </h2>
          <p className="mt-4 text-white/50 font-light">
            İstədiyiniz həkimi və vaxtı seçin
          </p>
        </motion.div>

        <div className="mx-auto max-w-4xl">
          {step === 'doctor' && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {activeDoctors.map((doc, i) => (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <button
                    onClick={() => { setSelectedDoctorId(doc.id); setStep('datetime'); setViewMonth(new Date().getMonth()); setViewYear(new Date().getFullYear()); }}
                    className="group glass-card p-5 text-left hover:shadow-xl hover:shadow-brand-red/5 transition-all hover:-translate-y-0.5 cursor-pointer border border-white/5 hover:border-brand-red/30 w-full"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="h-12 w-12 shrink-0 rounded-xl overflow-hidden ring-2 ring-brand-red/30">
                        <img src={doc.photo || fallbackImg(doc.id)} alt={doc.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-heading font-semibold text-sm text-white truncate">{doc.name}</p>
                        <p className="text-xs text-white/50 truncate">{doc.title}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-white/40">
                      <span className="flex items-center gap-1"><Award className="h-3 w-3 text-brand-red" />{doc.experience} il</span>
                      <span className="flex items-center gap-1"><GraduationCap className="h-3 w-3 text-brand-red" />{doc.education.length} degrees</span>
                    </div>
                  </button>
                </motion.div>
              ))}
            </div>
          )}

          {step === 'datetime' && selectedDoctor && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid gap-8 lg:grid-cols-2"
            >
              <Card className="glass-card border-white/5">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <button onClick={() => { setViewMonth((prev) => (prev === 0 ? 11 : prev - 1)); if (viewMonth === 0) setViewYear((y) => y - 1); }} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-white/60 hover:text-white">
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <span className="font-heading font-semibold text-sm text-white">{monthNames[viewMonth]} {viewYear}</span>
                    <button onClick={() => { setViewMonth((prev) => (prev === 11 ? 0 : prev + 1)); if (viewMonth === 11) setViewYear((y) => y + 1); }} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-white/60 hover:text-white">
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-7 mb-2">
                    {dayHeaders.map((d, i) => <div key={i} className="text-center text-xs font-medium text-white/30 py-1">{d}</div>)}
                  </div>

                  <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1 }).map((_, i) => <div key={`e${i}`} />)}
                    {calendarDays.map((day) => (
                      <button
                        key={day.date}
                        disabled={day.disabled}
                        onClick={() => { setSelectedDate(day.date); setSelectedTime(''); }}
                        className={cn(
                          'aspect-square rounded-xl text-sm font-medium transition-all flex items-center justify-center',
                          day.disabled && !day.full && 'text-white/10 cursor-not-allowed',
                          day.full && !day.disabled && 'text-white/20 bg-white/5 cursor-not-allowed line-through',
                          !day.disabled && !day.full && day.date !== selectedDate && 'hover:bg-white/10 cursor-pointer text-white/70',
                          day.date === selectedDate && 'bg-brand-red text-white shadow-md'
                        )}
                      >
                        {day.day}
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div>
                {selectedDate && (
                  <div className="space-y-4">
                    <Card className="glass-card border-white/5">
                      <CardContent className="p-5">
                        <div className="flex items-center gap-2 mb-4">
                          <Clock className="h-4 w-4 text-brand-red" />
                          <span className="text-sm font-heading font-semibold text-white">
                            {(() => { const d = new Date(selectedDate + 'T12:00:00'); return `${d.getDate()} ${monthNames[d.getMonth()]} ${d.getFullYear()}`; })()}
                          </span>
                        </div>

                        {slots.length === 0 && (
                          <p className="text-sm text-white/30 py-4 text-center">Bu tarixdə boş vaxt yoxdur</p>
                        )}

                        {availableSlots.length > 0 && (
                          <div className="mb-4">
                            <p className="text-xs text-white/30 mb-2">Boş ({availableSlots.length})</p>
                            <div className="flex flex-wrap gap-2">
                              {availableSlots.map((s) => (
                                <button
                                  key={s.time}
                                  onClick={() => setSelectedTime(s.time)}
                                  className={cn(
                                    'px-3 py-1.5 rounded-lg text-xs font-medium border transition-all',
                                    selectedTime === s.time
                                      ? 'border-brand-red bg-brand-red/10 text-brand-red'
                                      : 'border-white/10 hover:border-brand-red/40 text-white/70'
                                  )}
                                >
                                  {s.time}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {bookedSlots.length > 0 && (
                          <div>
                            <p className="text-xs text-white/30 mb-2">Doludur ({bookedSlots.length})</p>
                            <div className="flex flex-wrap gap-2">
                              {bookedSlots.map((s) => (
                                <span key={s.time} className="px-3 py-1.5 rounded-lg text-xs font-medium border border-white/5 text-white/20 bg-white/5 line-through cursor-not-allowed">
                                  {s.time}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    {selectedTime && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <Card className="glass-card border-white/5">
                          <CardContent className="p-5">
                            <h4 className="text-sm font-heading font-semibold text-white mb-4">Məlumatlarınız</h4>
                            <div className="space-y-3">
                              <div className="space-y-1.5">
                                <Label className="text-xs text-white/50">Ad, Soyad *</Label>
                                <div className="relative">
                                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
                                  <Input id="reg-name" className="pl-9 h-10 text-sm bg-white/5 border-white/10 text-white placeholder:text-white/30" placeholder="Adınız və soyadınız" value={patientName} onChange={(e) => setPatientName(e.target.value)} />
                                </div>
                              </div>
                              <div className="space-y-1.5">
                                <Label className="text-xs text-white/50">Telefon *</Label>
                                <div className="relative">
                                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
                                  <Input id="reg-phone" className="pl-9 h-10 text-sm bg-white/5 border-white/10 text-white placeholder:text-white/30" type="tel" placeholder="+994 XX XXX XX XX" value={patientPhone} onChange={(e) => setPatientPhone(e.target.value)} />
                                </div>
                              </div>
                              <Button className="w-full bg-brand-red hover:bg-red-600 text-white" size="sm" onClick={handleSubmit} disabled={!patientName || !patientPhone || submitting}>
                                {submitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Göndərilir...</> : 'Qeydiyyatı Təsdiqlə'}
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    )}
                  </div>
                )}

                {!selectedDate && (
                  <Card className="glass-card border-white/5">
                    <CardContent className="p-10 text-center">
                      <CalendarDays className="mx-auto h-10 w-10 text-white/10 mb-3" />
                      <p className="text-sm text-white/30">Tarix seçin</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </motion.div>
          )}

          <div className="mt-6 text-center">
            <button onClick={() => { if (step === 'datetime') { setStep('doctor'); setSelectedDoctorId(''); setSelectedDate(''); setSelectedTime(''); } }} className="text-sm text-white/30 hover:text-white transition-colors">
              {step === 'datetime' && '← Həkimlərə qayıt'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
