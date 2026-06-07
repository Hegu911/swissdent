export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialty: string;
  bio: string;
  education: string[];
  experience: number;
  photo: string;
  isActive: boolean;
  order: number;
}

export interface Schedule {
  id: string;
  doctorId: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  slotDuration: number;
  isActive: boolean;
}

export interface Appointment {
  id: string;
  doctorId: string;
  date: string;
  time: string;
  patientName: string;
  patientPhone: string;
  patientEmail?: string;
  notes?: string;
  status: 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  price: string;
  order: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  imageUrl: string;
  author: string;
  tags: string[];
  createdAt: string;
  published: boolean;
}

export interface ClinicInfo {
  name: string;
  nameFull: string;
  slogan: string;
  description: string;
  address: string;
  phone: string;
  phoneDisplay: string;
  phoneAlt: string;
  phoneAltDisplay: string;
  hotline: string;
  email: string;
  website: string;
  workingHours: string;
  instagram: string;
  about: string;
  stats: { label: string; value: string }[];
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  avatar: string;
  phone?: string;
}
