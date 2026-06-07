'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Award,
  GraduationCap,
  CalendarDays,
  Clock,
  Phone,
  CheckCircle2,
  User,
  MessageSquare,
} from 'lucide-react';
import { useClinic } from '@/context/clinic-context';
import {
  getMinBookingDate,
  getMaxBookingDate,
  formatDateShortAz,
  formatDateDayMonth,
} from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const fallbackImg = (id: string) => `https://i.pravatar.cc/300?u=${id}`;

export default function DoctorDetailPage() {
  const params = useParams();
  const { doctors, getDoctorSchedules, getAvailableSlots, addAppointment } = useClinic();
  const doctor = doctors.find((d) => d.id === params.id);

  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (!doctor) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-black via-luxury-900 to-black">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-white">Həkim tapılmadı</h2>
          <Button asChild className="mt-4">
            <Link href="/hekimler">Geri qayıt</Link>
          </Button>
        </div>
      </div>
    );
  }

  const schedules = getDoctorSchedules(doctor.id);
  const slots = selectedDate ? getAvailableSlots(doctor.id, selectedDate) : [];
  const availableSlots = slots.filter((s) => s.available);
  const bookedSlots = slots.filter((s) => !s.available);

  const generateDates = () => {
    const dates: { value: string; label: string; dayOfWeek: number }[] = [];
    const start = new Date(getMinBookingDate() + 'T12:00:00');
    const end = new Date(getMaxBookingDate() + 'T12:00:00');
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const dayOfWeek = d.getDay() === 0 ? 7 : d.getDay();
      dates.push({
        value: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
        label: formatDateShortAz(d),
        dayOfWeek,
      });
    }
    return dates;
  };

  const dates = generateDates();
  const filteredDates = dates.filter((d) => schedules.some((s) => s.dayOfWeek === d.dayOfWeek)).slice(0, 14);

  const handleBook = async () => {
    if (!selectedDate || !selectedTime || !patientName || !patientPhone) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    addAppointment({
      doctorId: doctor.id,
      date: selectedDate,
      time: selectedTime,
      patientName,
      patientPhone,
      notes,
    });
    setSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center px-4 bg-gradient-to-b from-black via-luxury-900 to-black">
        <Card className="glass-card max-w-md text-center w-full">
          <CardContent className="p-8 sm:p-10">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-red/10">
              <CheckCircle2 className="h-8 w-8 text-brand-red" />
            </div>
            <h3 className="mb-2 text-xl font-heading font-bold text-white">Randevunuz təsdiqləndi!</h3>
            <p className="text-sm text-white/50 mb-6">
              {doctor.name} üçün {formatDateDayMonth(selectedDate)} saat {selectedTime}-da randevu qeydə alındı.
            </p>
            <Button asChild className="bg-brand-red hover:bg-red-600 text-white">
              <Link href="/">Ana səhifəyə dön</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gradient-to-b from-black via-luxury-900 to-black">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/hekimler"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-white/40 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Həkimlərə qayıt</span>
        </Link>

        <div className="flex flex-col lg:grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-6 order-2 lg:order-1">
            <Card className="glass-card overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-brand-red to-red-600" />
              <CardContent className="p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row gap-4 sm:items-start">
                  <div className="h-20 w-20 shrink-0 rounded-2xl overflow-hidden ring-2 ring-brand-red/40 shadow-lg mx-auto sm:mx-0">
                    <img src={doctor.photo || fallbackImg(doctor.id)} alt={doctor.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="text-center sm:text-left">
                    <h1 className="text-xl sm:text-2xl font-heading font-bold text-white">{doctor.name}</h1>
                    <p className="text-brand-red font-medium text-sm sm:text-base">
                      {doctor.title}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-3 text-sm text-white/50 justify-center sm:justify-start">
                      <span className="flex items-center gap-1">
                        <Award className="h-3.5 w-3.5 text-brand-red shrink-0" />
                        {doctor.experience} il təcrübə
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-5 sm:p-6">
                <h2 className="mb-3 font-heading font-semibold text-white">Haqqında</h2>
                <p className="text-sm text-white/50 leading-relaxed">
                  {doctor.bio}
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-5 sm:p-6">
                <h2 className="mb-3 font-heading font-semibold flex items-center gap-2 text-white">
                  <GraduationCap className="h-4 w-4 text-brand-red shrink-0" />
                  Təhsil
                </h2>
                <ul className="space-y-2">
                  {doctor.education.map((edu, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-white/50">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red" />
                      {edu}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2 order-1 lg:order-2">
            <div className="lg:sticky lg:top-24">
              <Card className="glass-card">
                <CardContent className="p-5 sm:p-6">
                  <h3 className="mb-4 font-heading font-semibold flex items-center gap-2 text-white">
                    <CalendarDays className="h-4 w-4 text-brand-red shrink-0" />
                    Randevu
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <Label className="text-xs text-white/30 mb-2 block">
                        Tarix seçin
                      </Label>
                      <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1 snap-x">
                        {filteredDates.map((d) => (
                          <button
                            key={d.value}
                            onClick={() => { setSelectedDate(d.value); setSelectedTime(''); }}
                            className={`snap-start shrink-0 rounded-xl border px-2.5 py-2 text-center transition-all min-w-[68px] ${
                              selectedDate === d.value
                                ? 'border-brand-red bg-brand-red/10 shadow-md'
                                : 'border-white/10 hover:border-brand-red/40'
                            }`}
                          >
                            <div className="text-xs font-semibold text-white whitespace-nowrap">{d.label.split(',')[0]}</div>
                            <div className="text-[10px] text-white/40 whitespace-nowrap">{d.label.split(',')[1]?.trim()}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {selectedDate && (
                      <div>
                        <Label className="text-xs text-white/30 mb-2 block flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 shrink-0" />
                          Boş vaxtlar
                        </Label>
                        {availableSlots.length === 0 && (
                          <p className="text-xs text-white/30 py-3 text-center">Bu tarixdə boş vaxt yoxdur</p>
                        )}
                        {availableSlots.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {availableSlots.map((slot) => (
                              <button
                                key={slot.time}
                                onClick={() => setSelectedTime(slot.time)}
                                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                                  selectedTime === slot.time
                                    ? 'border-brand-red bg-brand-red text-white shadow-md'
                                    : 'border-white/10 hover:border-brand-red/40 text-white/70'
                                }`}
                              >
                                {slot.time}
                              </button>
                            ))}
                          </div>
                        )}
                        {bookedSlots.length > 0 && (
                          <div className="mt-2">
                            <p className="text-[10px] text-white/30 mb-1">Doludur:</p>
                            <div className="flex flex-wrap gap-1.5">
                              {bookedSlots.map((slot) => (
                                <span key={slot.time} className="rounded-lg border border-white/5 bg-white/5 px-3 py-1.5 text-xs text-white/20 line-through">
                                  {slot.time}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {selectedTime && (
                      <div className="space-y-3 pt-3 border-t border-white/10">
                        <div className="space-y-1.5">
                          <Label className="text-xs text-white/30 flex items-center gap-1">
                            <User className="h-3.5 w-3.5 shrink-0" />
                            Ad, Soyad *
                          </Label>
                          <Input
                            className="bg-white/5 border-white/10 text-white placeholder:text-white/30 h-10 text-sm"
                            placeholder="Ad, Soyad"
                            value={patientName}
                            onChange={(e) => setPatientName(e.target.value)}
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-xs text-white/30 flex items-center gap-1">
                            <Phone className="h-3.5 w-3.5 shrink-0" />
                            Telefon *
                          </Label>
                          <Input
                            className="bg-white/5 border-white/10 text-white placeholder:text-white/30 h-10 text-sm"
                            placeholder="+994 XX XXX XX XX"
                            value={patientPhone}
                            onChange={(e) => setPatientPhone(e.target.value)}
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-xs text-white/30 flex items-center gap-1">
                            <MessageSquare className="h-3.5 w-3.5 shrink-0" />
                            Qeyd
                          </Label>
                          <textarea
                            placeholder="Qeyd (istəyə bağlı)..."
                            className="flex min-h-[60px] w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white shadow-sm placeholder:text-white/30 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-red"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                          />
                        </div>
                        <Button
                          className="w-full bg-brand-red hover:bg-red-600 text-white h-10"
                          disabled={!patientName || !patientPhone || submitting}
                          onClick={handleBook}
                        >
                          {submitting ? 'Göndərilir...' : 'Randevunu Təsdiqlə'}
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
