'use client';

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import type { Doctor, Schedule, Appointment, TimeSlot, ServiceItem, BlogPost, ClinicInfo, GalleryItem, Testimonial } from '@/lib/types';
import {
  clinicInfo as defaultClinicInfo,
  initialServices,
  initialDoctors,
  initialSchedules,
  initialAppointments,
  initialBlogPosts,
  initialGallery,
  initialTestimonials,
} from '@/lib/mock-data';
import { generateId, generateTimeSlots } from '@/lib/utils';

interface ClinicContextType {
  info: ClinicInfo;
  updateInfo: (data: Partial<ClinicInfo>) => void;
  doctors: Doctor[];
  schedules: Schedule[];
  appointments: Appointment[];
  services: ServiceItem[];
  blogPosts: BlogPost[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  addDoctor: (data: Omit<Doctor, 'id'>) => void;
  updateDoctor: (id: string, data: Partial<Doctor>) => void;
  deleteDoctor: (id: string) => void;
  addSchedule: (data: Omit<Schedule, 'id'>) => void;
  updateSchedule: (id: string, data: Partial<Schedule>) => void;
  deleteSchedule: (id: string) => void;
  addAppointment: (data: Omit<Appointment, 'id' | 'createdAt' | 'status'>) => Appointment;
  updateAppointment: (id: string, data: Partial<Appointment>) => void;
  addService: (data: Omit<ServiceItem, 'id'>) => void;
  updateService: (id: string, data: Partial<ServiceItem>) => void;
  deleteService: (id: string) => void;
  addBlogPost: (data: Omit<BlogPost, 'id'>) => void;
  updateBlogPost: (id: string, data: Partial<BlogPost>) => void;
  deleteBlogPost: (id: string) => void;
  addGalleryItem: (data: Omit<GalleryItem, 'id'>) => void;
  updateGalleryItem: (id: string, data: Partial<GalleryItem>) => void;
  deleteGalleryItem: (id: string) => void;
  addTestimonial: (data: Omit<Testimonial, 'id'>) => void;
  updateTestimonial: (id: string, data: Partial<Testimonial>) => void;
  deleteTestimonial: (id: string) => void;
  getDoctorSchedules: (doctorId: string) => Schedule[];
  getDoctorAppointments: (doctorId: string, date: string) => Appointment[];
  getAvailableSlots: (doctorId: string, date: string) => TimeSlot[];
}

const ClinicContext = createContext<ClinicContextType | null>(null);

export function ClinicProvider({ children }: { children: ReactNode }) {
  const [info, setInfo] = useState<ClinicInfo>(defaultClinicInfo);
  const [doctors, setDoctors] = useState<Doctor[]>(initialDoctors);
  const [schedules, setSchedules] = useState<Schedule[]>(initialSchedules);
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [services, setServices] = useState<ServiceItem[]>(initialServices);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(initialBlogPosts);
  const [gallery, setGallery] = useState<GalleryItem[]>(initialGallery);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);

  const updateInfo = useCallback((data: Partial<ClinicInfo>) => {
    setInfo((prev) => ({ ...prev, ...data }));
  }, []);

  const addDoctor = useCallback((data: Omit<Doctor, 'id'>) => {
    setDoctors((prev) => [...prev, { ...data, id: generateId() }]);
  }, []);
  const updateDoctor = useCallback((id: string, data: Partial<Doctor>) => {
    setDoctors((prev) => prev.map((d) => (d.id === id ? { ...d, ...data } : d)));
  }, []);
  const deleteDoctor = useCallback((id: string) => {
    setDoctors((prev) => prev.filter((d) => d.id !== id));
    setSchedules((prev) => prev.filter((s) => s.doctorId !== id));
  }, []);

  const addSchedule = useCallback((data: Omit<Schedule, 'id'>) => {
    setSchedules((prev) => [...prev, { ...data, id: generateId() }]);
  }, []);
  const updateSchedule = useCallback((id: string, data: Partial<Schedule>) => {
    setSchedules((prev) => prev.map((s) => (s.id === id ? { ...s, ...data } : s)));
  }, []);
  const deleteSchedule = useCallback((id: string) => {
    setSchedules((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const addAppointment = useCallback((data: Omit<Appointment, 'id' | 'createdAt' | 'status'>) => {
    const appointment: Appointment = { ...data, id: generateId(), status: 'confirmed', createdAt: new Date().toISOString() };
    setAppointments((prev) => [...prev, appointment]);
    return appointment;
  }, []);

  const updateAppointment = useCallback((id: string, data: Partial<Appointment>) => {
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, ...data } : a)));
  }, []);

  const addService = useCallback((data: Omit<ServiceItem, 'id'>) => {
    setServices((prev) => [...prev, { ...data, id: generateId() }]);
  }, []);
  const updateService = useCallback((id: string, data: Partial<ServiceItem>) => {
    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, ...data } : s)));
  }, []);
  const deleteService = useCallback((id: string) => {
    setServices((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const addBlogPost = useCallback((data: Omit<BlogPost, 'id'>) => {
    setBlogPosts((prev) => [...prev, { ...data, id: generateId() }]);
  }, []);
  const updateBlogPost = useCallback((id: string, data: Partial<BlogPost>) => {
    setBlogPosts((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));
  }, []);
  const deleteBlogPost = useCallback((id: string) => {
    setBlogPosts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const addGalleryItem = useCallback((data: Omit<GalleryItem, 'id'>) => {
    setGallery((prev) => [...prev, { ...data, id: generateId() }]);
  }, []);
  const updateGalleryItem = useCallback((id: string, data: Partial<GalleryItem>) => {
    setGallery((prev) => prev.map((g) => (g.id === id ? { ...g, ...data } : g)));
  }, []);
  const deleteGalleryItem = useCallback((id: string) => {
    setGallery((prev) => prev.filter((g) => g.id !== id));
  }, []);

  const addTestimonial = useCallback((data: Omit<Testimonial, 'id'>) => {
    setTestimonials((prev) => [...prev, { ...data, id: generateId() }]);
  }, []);
  const updateTestimonial = useCallback((id: string, data: Partial<Testimonial>) => {
    setTestimonials((prev) => prev.map((t) => (t.id === id ? { ...t, ...data } : t)));
  }, []);
  const deleteTestimonial = useCallback((id: string) => {
    setTestimonials((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const getDoctorSchedules = useCallback((doctorId: string) => schedules.filter((s) => s.doctorId === doctorId && s.isActive), [schedules]);
  const getDoctorAppointments = useCallback((doctorId: string, date: string) => appointments.filter((a) => a.doctorId === doctorId && a.date === date), [appointments]);

  const getAvailableSlots = useCallback((doctorId: string, date: string) => {
    const doctorSchedules = schedules.filter((s) => s.doctorId === doctorId && s.isActive);
    const dateObj = new Date(date + 'T12:00:00');
    const dayOfWeek = dateObj.getDay() === 0 ? 7 : dateObj.getDay();
    const daySchedule = doctorSchedules.find((s) => s.dayOfWeek === dayOfWeek);
    if (!daySchedule) return [];
    const booked = appointments.filter((a) => a.doctorId === doctorId && a.date === date && a.status === 'confirmed');
    return generateTimeSlots(daySchedule, date, booked);
  }, [schedules, appointments]);

  return (
    <ClinicContext.Provider value={{
      info, updateInfo,
      doctors, schedules, appointments, services, blogPosts, gallery, testimonials,
      addDoctor, updateDoctor, deleteDoctor,
      addSchedule, updateSchedule, deleteSchedule,
      addAppointment, updateAppointment,
      addService, updateService, deleteService,
      addBlogPost, updateBlogPost, deleteBlogPost,
      addGalleryItem, updateGalleryItem, deleteGalleryItem,
      addTestimonial, updateTestimonial, deleteTestimonial,
      getDoctorSchedules, getDoctorAppointments, getAvailableSlots,
    }}>
      {children}
    </ClinicContext.Provider>
  );
}

export function useClinic() {
  const ctx = useContext(ClinicContext);
  if (!ctx) throw new Error('useClinic must be used within ClinicProvider');
  return ctx;
}
