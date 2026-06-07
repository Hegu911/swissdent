import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { Schedule, Appointment, TimeSlot, Doctor } from './types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateId(): string {
  return `id_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

const dayNames = ['Bazar', 'B.e ertəsi', 'Çərşənbə axşamı', 'Çərşənbə', 'Cümə axşamı', 'Cümə', 'Şənbə'];

export function getDayName(dayOfWeek: number): string {
  return dayNames[dayOfWeek] ?? '';
}

export function getShortDayName(dayOfWeek: number): string {
  return dayNames[dayOfWeek]?.slice(0, 3) ?? '';
}

export function generateTimeSlots(
  schedule: Schedule,
  date: string,
  appointments: Appointment[]
): TimeSlot[] {
  const [startH, startM] = schedule.startTime.split(':').map(Number);
  const [endH, endM] = schedule.endTime.split(':').map(Number);

  const startMinutes = startH * 60 + startM;
  const endMinutes = endH * 60 + endM;
  const duration = schedule.slotDuration;

  const bookedTimes = new Set(
    appointments
      .filter((a) => a.date === date && a.doctorId === schedule.doctorId && a.status === 'confirmed')
      .map((a) => a.time)
  );

  const slots: TimeSlot[] = [];

  for (let m = startMinutes; m + duration <= endMinutes; m += duration) {
    const h = Math.floor(m / 60);
    const min = m % 60;
    const time = `${h.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;
    slots.push({
      time,
      available: !bookedTimes.has(time),
    });
  }

  return slots;
}

export function getSchedulesForDay(schedules: Schedule[], dayOfWeek: number): Schedule[] {
  return schedules.filter((s) => s.dayOfWeek === dayOfWeek && s.isActive);
}

export function getTodayDayOfWeek(): number {
  const d = new Date().getDay();
  return d === 0 ? 7 : d;
}

export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const azMonths = ['Yanvar','Fevral','Mart','Aprel','May','İyun','İyul','Avqust','Sentyabr','Oktyabr','Noyabr','Dekabr'];
const azMonthsShort = ['Yan','Fev','Mar','Apr','May','İyn','İyl','Avq','Sen','Okt','Noy','Dek'];
const azWeekdaysShort = ['Baz','B.e','Ç.a','Çər','C.a','Cüm','Şən'];

export function formatDateDisplay(dateStr: string): string {
  const d = new Date(dateStr + 'T12:00:00');
  return `${d.getDate()} ${azMonths[d.getMonth()]} ${d.getFullYear()}`;
}

export function formatDateDisplayShort(dateStr: string): string {
  const d = new Date(dateStr + 'T12:00:00');
  const day = d.getDate();
  const month = azMonthsShort[d.getMonth()];
  const wd = azWeekdaysShort[d.getDay()];
  return `${day} ${month}, ${wd}`;
}

export function formatDateFullAz(dateStr: string): string {
  const d = new Date(dateStr + 'T12:00:00');
  return `${d.getDate()} ${azMonths[d.getMonth()]} ${d.getFullYear()}`;
}

export function formatDateShortAz(d: Date): string {
  const day = d.getDate();
  const month = azMonthsShort[d.getMonth()];
  const wd = azWeekdaysShort[d.getDay()];
  return `${day} ${month}, ${wd}`;
}

export function formatDateDayMonth(dateStr: string): string {
  const d = new Date(dateStr + 'T12:00:00');
  return `${d.getDate()} ${azMonths[d.getMonth()]}`;
}

export function getMinBookingDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return formatDate(d);
}

export function getMaxBookingDate(): string {
  const d = new Date();
  d.setFullYear(d.getFullYear() + 1);
  return formatDate(d);
}

export function getDoctorInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter((_, i, a) => i === 0 || i === a.length - 1)
    .map((n) => n[0])
    .join('')
    .toUpperCase();
}

export function getDoctorById(doctors: Doctor[], id: string): Doctor | undefined {
  return doctors.find((d) => d.id === id);
}
