'use client';

import { useState } from 'react';
import {
  CalendarDays,
  Clock,
  User,
  Phone,
  MessageSquare,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { useClinic } from '@/context/clinic-context';
import {
  getMinBookingDate,
  getMaxBookingDate,
  formatDateShortAz,
  formatDateDayMonth,
} from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

function generateDateRange() {
  const dates: { value: string; label: string; dayOfWeek: number }[] = [];
  const start = new Date(getMinBookingDate() + 'T12:00:00');
  const end = new Date(getMaxBookingDate() + 'T12:00:00');
  const now = new Date();

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const dayOfWeek = d.getDay() === 0 ? 7 : d.getDay();
    const value = d.toISOString().slice(0, 10);
    const label = formatDateShortAz(d);
    const isToday =
      d.getDate() === now.getDate() &&
      d.getMonth() === now.getMonth() &&
      d.getFullYear() === now.getFullYear();
    if (!isToday) {
      dates.push({ value, label, dayOfWeek });
    }
  }

  return dates;
}

export function BookingSection() {
  const { doctors, getAvailableSlots, addAppointment, getDoctorSchedules } =
    useClinic();

  const activeDoctors = doctors.filter((d) => d.isActive);

  const [step, setStep] = useState<'doctor' | 'datetime' | 'info' | 'done'>('doctor');
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const dates = generateDateRange();
  const selectedDoctor = doctors.find((d) => d.id === selectedDoctorId);
  const slots = selectedDoctorId && selectedDate ? getAvailableSlots(selectedDoctorId, selectedDate) : [];

  const selectedDaySchedule = selectedDoctorId && selectedDate
    ? getDoctorSchedules(selectedDoctorId).find((s) => {
        const dayNum = new Date(selectedDate + 'T12:00:00').getDay() === 0 ? 7 : new Date(selectedDate + 'T12:00:00').getDay();
        return s.dayOfWeek === dayNum;
      })
    : null;

  const availableSlots = slots.filter((s) => s.available);
  const bookedSlots = slots.filter((s) => !s.available);

  const handleSubmit = async () => {
    if (!selectedDoctorId || !selectedDate || !selectedTime || !patientName || !patientPhone) return;

    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));

    addAppointment({
      doctorId: selectedDoctorId,
      date: selectedDate,
      time: selectedTime,
      patientName,
      patientPhone,
      notes,
    });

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
    setNotes('');
  };

  if (step === 'done') {
    return (
      <section id="randevu" className="py-20 sm:py-28 bg-gradient-to-b from-muted/30 to-background">
        <div className="mx-auto max-w-lg px-4 sm:px-6">
          <Card className="glass-card text-center">
            <CardContent className="p-10">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Randevunuz təsdiqləndi!</h3>
              <p className="mb-6 text-sm text-muted-foreground">
                {selectedDoctor?.name} üçün {formatDateDayMonth(selectedDate)} saat {selectedTime}-da randevunuz qeydə alındı.
                <br />
                Təsdiq üçün {patientPhone} nömrəsinə SMS göndəriləcək.
              </p>
              <Button onClick={reset}>Yeni randevu</Button>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section id="randevu" className="py-20 sm:py-28 bg-gradient-to-b from-muted/30 to-background">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <span className="mb-4 inline-block rounded-full border border-gold-200 bg-gold-50 px-3 py-1 text-xs font-medium text-gold-700 dark:border-gold-800 dark:bg-gold-950 dark:text-gold-300">
            Randevu
          </span>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Onlayn{' '}
            <span className="text-gradient">randevu alın</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            İstədiyiniz həkim və vaxtı seçin, qalanını bizə buraxın
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3 space-y-6">
            {/* Step 1: Doctor selection */}
            <Card className={`glass-card transition-opacity ${step === 'doctor' ? '' : 'opacity-60'}`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold-100 dark:bg-gold-900/50 text-gold-600 dark:text-gold-400 text-xs font-bold">
                    1
                  </span>
                  Həkim seçin
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {activeDoctors.map((doc) => (
                    <button
                      key={doc.id}
                      onClick={() => {
                        setSelectedDoctorId(doc.id);
                        setSelectedDate('');
                        setSelectedTime('');
                        setStep('datetime');
                      }}
                      className={`flex flex-col items-center gap-1.5 rounded-xl border p-3 text-center transition-all ${
                        selectedDoctorId === doc.id
                          ? 'border-gold-500 bg-gold-50 dark:bg-gold-950/50 shadow-md'
                          : 'border-border hover:border-gold-300 hover:bg-muted/50'
                      }`}
                    >
                      <div className="h-10 w-10 shrink-0 rounded-full overflow-hidden ring-2 ring-gold-400/40">
                        <img src={doc.photo || '/images/doctors/default.svg'} alt={doc.name} className="h-full w-full object-cover" />
                      </div>
                      <span className="text-xs font-medium leading-tight">
                        {doc.name.split(' ').slice(0, 2).join(' ')}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {doc.specialty}
                      </span>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Step 2: Date & Time */}
            <Card className={`glass-card transition-opacity ${step === 'datetime' || step === 'info' ? '' : 'opacity-40 pointer-events-none'}`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold-100 dark:bg-gold-900/50 text-gold-600 dark:text-gold-400 text-xs font-bold">
                    2
                  </span>
                  Tarix və saat seçin
                </CardTitle>
              </CardHeader>
              <CardContent>
                {selectedDoctor && (
                  <div className="space-y-5">
                    {/* Date picker */}
                    <div>
                      <Label className="mb-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                        <CalendarDays className="h-3.5 w-3.5" />
                        Tarix
                      </Label>
                      <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-none">
                        {dates
                          .filter((d) =>
                            getDoctorSchedules(selectedDoctorId).some(
                              (s) => s.dayOfWeek === d.dayOfWeek
                            )
                          )
                          .map((d) => (
                            <button
                              key={d.value}
                              onClick={() => {
                                setSelectedDate(d.value);
                                setSelectedTime('');
                              }}
                              className={`shrink-0 rounded-xl border px-3 py-2.5 text-center transition-all min-w-[80px] ${
                                selectedDate === d.value
                                  ? 'border-gold-500 bg-gold-50 dark:bg-gold-950/50 shadow-md'
                                  : 'border-border hover:border-gold-300'
                              }`}
                            >
                              <div className="text-xs font-semibold">
                                {d.label.split(',')[0]}
                              </div>
                              <div className="text-[10px] text-muted-foreground">
                                {d.label.split(',')[1]?.trim()}
                              </div>
                            </button>
                          ))}
                      </div>
                    </div>

                    {/* Time slots */}
                    {selectedDate && (
                      <div>
                        <Label className="mb-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Clock className="h-3.5 w-3.5" />
                          Boş vaxtlar
                        </Label>

                        {selectedDaySchedule && (
                          <p className="mb-2 text-xs text-muted-foreground">
                            İş saatı: {selectedDaySchedule.startTime} – {selectedDaySchedule.endTime}
                            {' · '}
                            Hər {selectedDaySchedule.slotDuration} dəq
                          </p>
                        )}

                        <div className="flex flex-wrap gap-1.5">
                          {availableSlots.map((slot) => (
                            <button
                              key={slot.time}
                              onClick={() => {
                                setSelectedTime(slot.time);
                                setStep('info');
                              }}
                              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                                selectedTime === slot.time
                                  ? 'border-gold-500 bg-gold-500 text-white shadow-md'
                                  : 'border-border hover:border-gold-300 hover:bg-gold-50 dark:hover:bg-gold-950/30'
                              }`}
                            >
                              {slot.time}
                            </button>
                          ))}
                        </div>

                        {bookedSlots.length > 0 && (
                          <div className="mt-3">
                            <p className="mb-1.5 text-xs text-muted-foreground">
                              Dolu vaxtlar:
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {bookedSlots.map((slot) => (
                                <span
                                  key={slot.time}
                                  className="rounded-lg border border-border/50 bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground/60 line-through"
                                >
                                  {slot.time}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {slots.length === 0 && (
                          <p className="text-sm text-muted-foreground">
                            Bu tarixdə boş vaxt yoxdur.
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Step 3: Patient info */}
            <Card className={`glass-card transition-opacity ${step === 'info' ? '' : 'opacity-40 pointer-events-none'}`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold-100 dark:bg-gold-900/50 text-gold-600 dark:text-gold-400 text-xs font-bold">
                    3
                  </span>
                  Məlumatlarınız
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="name" className="text-xs text-muted-foreground">
                      Adınız *
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="name"
                        placeholder="Adınız və soyadınız"
                        className="pl-9"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="phone" className="text-xs text-muted-foreground">
                      Telefon *
                    </Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="phone"
                        placeholder="+994 XX XXX XX XX"
                        className="pl-9"
                        value={patientPhone}
                        onChange={(e) => setPatientPhone(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="notes" className="text-xs text-muted-foreground">
                      Qeyd (istəyə bağlı)
                    </Label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <textarea
                        id="notes"
                        placeholder="Müalicə və ya şikayətiniz haqqında qeyd..."
                        className="flex min-h-[80px] w-full rounded-lg border border-input bg-transparent px-3 py-2 pl-9 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                      />
                    </div>
                  </div>

                  <Button
                    className="w-full"
                    size="lg"
                    disabled={!patientName || !patientPhone || submitting}
                    onClick={handleSubmit}
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Göndərilir...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="mr-2 h-4 w-4" />
                        Randevunu təsdiqlə
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Summary sidebar */}
          <div className="lg:col-span-2">
            <Card className="glass-card sticky top-20">
              <CardHeader>
                <CardTitle className="text-base">Randevu xülasəsi</CardTitle>
              </CardHeader>
              <CardContent>
                {selectedDoctor ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                    <div className="h-12 w-12 shrink-0 rounded-xl overflow-hidden ring-2 ring-gold-400/40">
                      <img src={selectedDoctor.photo || '/images/doctors/default.svg'} alt={selectedDoctor.name} className="h-full w-full object-cover" />
                    </div>
                      <div>
                        <p className="text-sm font-medium">{selectedDoctor.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {selectedDoctor.title}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Tarix</span>
                        <span className="font-medium">
                          {selectedDate
                            ? formatDateDayMonth(selectedDate)
                            : '—'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Saat</span>
                        <span className="font-medium">{selectedTime || '—'}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Xəstə</span>
                        <span className="font-medium">{patientName || '—'}</span>
                      </div>
                    </div>

                    <div className="rounded-xl bg-muted/50 p-3">
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Randevunuzu <strong>24 saat</strong> əvvələdək pulsuz ləğv edə bilərsiniz.
                        Təsdiq SMS-i qeydiyyatdan sonra göndəriləcək.
                      </p>
                    </div>

                    <Badge variant="success" className="w-full justify-center gap-1 py-1.5">
                      <CalendarDays className="h-3.5 w-3.5" />
                      Pulsuz konsultasiya
                    </Badge>
                  </div>
                ) : (
                  <div className="py-8 text-center text-sm text-muted-foreground">
                    <CalendarDays className="mx-auto mb-2 h-8 w-8 opacity-50" />
                    <p>Randevu üçün həkim seçin</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
