import type { Doctor, Schedule, Appointment, ServiceItem, BlogPost, ClinicInfo, GalleryItem, Testimonial } from './types';

export const clinicInfo: ClinicInfo = {
  name: 'SWISSDENT',
  nameFull: 'SWISSDENT by AQS',
  slogan: 'SWISSDENT Stomatoloji Klinika — Premium Stomatoloji Xidmət',
  description: 'SWISSDENT Stomatoloji Klinika — Bakıda premium stomatoloji xidmət. Müasir texnologiyalar, təcrübəli mütəxəssislər və fərdi yanaşma ilə sağlam və gözəl təbəssüm.',
  address: 'Bakı şəhəri, Yasamal rayonu, A.M. Şərifzadə küçəsi 92',
  phone: '+994124323200',
  phoneDisplay: '012 432 32 00',
  phoneAlt: '+994998303200',
  phoneAltDisplay: '099 830 32 00',
  hotline: '*3200',
  email: 'swissdent@aqsgroup.az',
  website: 'www.aqsgroup.az',
  workingHours: 'B.e - Şən: 09:00 - 20:00',
  instagram: 'https://instagram.com/swissdent.az',
  about: 'SWISSDENT by AQS — Bakıda premium stomatoloji mərkəz. Ən son texnologiyalar və fərdi yanaşma ilə yüksək keyfiyyətli stomatoloji xidmət göstəririk. Təcrübəli mütəxəssislərimiz hər bir xəstəyə qayğı ilə yanaşır, ağrısız və rahat müalicə təmin edir.',
  stats: [
    { label: 'Xoşbəxt xəstə', value: '5000+' },
    { label: 'İllik təcrübə', value: '10+' },
    { label: 'Müasir avadanlıq', value: '100%' },
    { label: 'Standartlar', value: 'Premium' },
  ],
};

export const initialServices: ServiceItem[] = [
  { id: 's1', title: 'Diş İmplantları', description: 'Diş itkisi zamanı müasir implantlar vasitəsilə təbii görünüş və funksiyanın bərpası. İsveçrə və Alman istehsalı implantlar.', iconName: 'Brain', price: '700₼ - 1500₼', order: 1 },
  { id: 's2', title: 'Ortodontiya', description: 'Braket sistemləri və şəffaf plaşkalarla dişlərin düzəldilməsi və qapanış pozuntularının korreksiyası.', iconName: 'Ruler', price: '1500₼ - 3000₼', order: 2 },
  { id: 's3', title: 'Diş Ağardılması', description: 'Peşəkar ağardıcı sistemlərlə dişlərin rənginin bir neçə ton açılması. Təhlükəsiz və effektiv.', iconName: 'Sun', price: '200₼ - 400₼', order: 3 },
  { id: 's4', title: 'Vineerlər', description: 'Laminate və vineer ilə təbəssümünüzün estetik görünüşünün yaxşılaşdırılması. Hollivud təbəssümü.', iconName: 'Sparkles', price: '300₼ - 800₼', order: 4 },
  { id: 's5', title: 'Uşaq Stomatologiyası', description: 'Kiçik xəstələr üçün yumşaq və qorxmadan müalicə, süd dişlərinin qorunması və profilaktika.', iconName: 'Heart', price: '50₼ - 200₼', order: 5 },
  { id: 's6', title: 'Cərrahiyyə', description: 'Diş çəkimi, kist əməliyyatları, implant qoyulması və digər cərrahi müdaxilələr.', iconName: 'Activity', price: '100₼ - 500₼', order: 6 },
];

export const initialDoctors: Doctor[] = [
  { id: 'd1', name: 'Dr. Elvin Məmmədov', title: 'Baş həkim, Cərrah-implantoloq', specialty: 'Cərrahi implantologiya', bio: '12 ildən artıq təcrübəyə malik baş həkim. Almaniyada və İsveçrədə ixtisaslaşma keçmiş, 1000-dən çox implant əməliyyatı həyata keçirmişdir.', education: ['Azərbaycan Tibb Universiteti', 'Berlin Charité — İmplantologiya', 'Zürix Universiteti — Cərrahi ixtisaslaşma'], experience: 12, photo: '/images/doctors/elvin.svg', isActive: true, order: 1 },
  { id: 'd2', name: 'Dr. Aytən Həsənova', title: 'Ortodontist', specialty: 'Ortodontiya', bio: 'Braket sistemləri və şəffaf plaşkalarla diş düzəltmə üzrə mütəxəssis. Hər yaş qrupundan xəstələrlə işləyir.', education: ['Azərbaycan Tibb Universiteti', 'İstanbul Universiteti — Ortodontiya'], experience: 8, photo: '/images/doctors/ayten.svg', isActive: true, order: 2 },
  { id: 'd3', name: 'Dr. Rəşad Əliyev', title: 'Endodontist', specialty: 'Kanal müalicəsi', bio: 'Mürəkkəb endodontik müalicələr və mikroskop altında kanal müalicəsi üzrə mütəxəssis.', education: ['Azərbaycan Tibb Universiteti', 'Vienna Dental School — Endodontiya'], experience: 7, photo: '/images/doctors/resad.svg', isActive: true, order: 3 },
  { id: 'd4', name: 'Dr. Lalə Quliyeva', title: 'Periodontoloq', specialty: 'Estetik stomatologiya', bio: 'Diş əti xəstəliklərinin müalicəsi və estetik stomatologiya üzrə mütəxəssis.', education: ['Azərbaycan Tibb Universiteti', 'Harvard School of Dental Medicine'], experience: 9, photo: '/images/doctors/lale.svg', isActive: true, order: 4 },
  { id: 'd5', name: 'Dr. Tural Rəhimov', title: 'Pedodontist', specialty: 'Uşaq stomatologiyası', bio: 'Uşaqlarla işləməkdə ixtisaslaşmış, qorxmadan müalicə üçün xüsusi yanaşma.', education: ['Azərbaycan Tibb Universiteti', 'Ankara Universiteti — Pedodontiya'], experience: 6, photo: '/images/doctors/tural.svg', isActive: true, order: 5 },
];

export const initialSchedules: Schedule[] = [
  { id: 'sch1', doctorId: 'd1', dayOfWeek: 1, startTime: '09:00', endTime: '17:00', slotDuration: 30, isActive: true },
  { id: 'sch2', doctorId: 'd1', dayOfWeek: 2, startTime: '09:00', endTime: '17:00', slotDuration: 30, isActive: true },
  { id: 'sch3', doctorId: 'd1', dayOfWeek: 3, startTime: '09:00', endTime: '17:00', slotDuration: 30, isActive: true },
  { id: 'sch4', doctorId: 'd1', dayOfWeek: 4, startTime: '09:00', endTime: '17:00', slotDuration: 30, isActive: true },
  { id: 'sch5', doctorId: 'd1', dayOfWeek: 5, startTime: '09:00', endTime: '17:00', slotDuration: 30, isActive: true },
  { id: 'sch6', doctorId: 'd1', dayOfWeek: 6, startTime: '10:00', endTime: '15:00', slotDuration: 30, isActive: true },
  { id: 'sch7', doctorId: 'd2', dayOfWeek: 1, startTime: '10:00', endTime: '18:00', slotDuration: 40, isActive: true },
  { id: 'sch8', doctorId: 'd2', dayOfWeek: 2, startTime: '10:00', endTime: '18:00', slotDuration: 40, isActive: true },
  { id: 'sch9', doctorId: 'd2', dayOfWeek: 3, startTime: '10:00', endTime: '18:00', slotDuration: 40, isActive: true },
  { id: 'sch10', doctorId: 'd2', dayOfWeek: 4, startTime: '10:00', endTime: '18:00', slotDuration: 40, isActive: true },
  { id: 'sch11', doctorId: 'd2', dayOfWeek: 5, startTime: '10:00', endTime: '18:00', slotDuration: 40, isActive: true },
  { id: 'sch12', doctorId: 'd3', dayOfWeek: 1, startTime: '09:00', endTime: '16:00', slotDuration: 45, isActive: true },
  { id: 'sch13', doctorId: 'd3', dayOfWeek: 2, startTime: '09:00', endTime: '16:00', slotDuration: 45, isActive: true },
  { id: 'sch14', doctorId: 'd3', dayOfWeek: 4, startTime: '09:00', endTime: '16:00', slotDuration: 45, isActive: true },
  { id: 'sch15', doctorId: 'd3', dayOfWeek: 5, startTime: '09:00', endTime: '16:00', slotDuration: 45, isActive: true },
  { id: 'sch16', doctorId: 'd3', dayOfWeek: 6, startTime: '10:00', endTime: '14:00', slotDuration: 45, isActive: true },
  { id: 'sch17', doctorId: 'd4', dayOfWeek: 1, startTime: '11:00', endTime: '19:00', slotDuration: 30, isActive: true },
  { id: 'sch18', doctorId: 'd4', dayOfWeek: 2, startTime: '11:00', endTime: '19:00', slotDuration: 30, isActive: true },
  { id: 'sch19', doctorId: 'd4', dayOfWeek: 3, startTime: '11:00', endTime: '19:00', slotDuration: 30, isActive: true },
  { id: 'sch20', doctorId: 'd4', dayOfWeek: 4, startTime: '11:00', endTime: '19:00', slotDuration: 30, isActive: true },
  { id: 'sch21', doctorId: 'd4', dayOfWeek: 5, startTime: '11:00', endTime: '17:00', slotDuration: 30, isActive: true },
  { id: 'sch22', doctorId: 'd5', dayOfWeek: 2, startTime: '09:00', endTime: '16:00', slotDuration: 30, isActive: true },
  { id: 'sch23', doctorId: 'd5', dayOfWeek: 3, startTime: '09:00', endTime: '16:00', slotDuration: 30, isActive: true },
  { id: 'sch24', doctorId: 'd5', dayOfWeek: 4, startTime: '09:00', endTime: '16:00', slotDuration: 30, isActive: true },
  { id: 'sch25', doctorId: 'd5', dayOfWeek: 5, startTime: '09:00', endTime: '16:00', slotDuration: 30, isActive: true },
  { id: 'sch26', doctorId: 'd5', dayOfWeek: 6, startTime: '10:00', endTime: '14:00', slotDuration: 30, isActive: true },
];

export const initialAppointments: Appointment[] = [
  { id: 'a1', doctorId: 'd1', date: '2026-06-08', time: '10:00', patientName: 'Kamran', patientPhone: '+994501234567', notes: 'İmplant məsləhətləşməsi', status: 'confirmed', createdAt: '2026-06-01T10:00:00Z' },
  { id: 'a2', doctorId: 'd1', date: '2026-06-08', time: '11:00', patientName: 'Leyla', patientPhone: '+994507654321', status: 'confirmed', createdAt: '2026-06-02T14:00:00Z' },
  { id: 'a3', doctorId: 'd2', date: '2026-06-09', time: '10:00', patientName: 'Nicat', patientPhone: '+994555555555', status: 'confirmed', createdAt: '2026-06-03T09:00:00Z' },
  { id: 'a4', doctorId: 'd2', date: '2026-06-09', time: '14:00', patientName: 'Səbinə', patientPhone: '+994557777777', status: 'confirmed', createdAt: '2026-06-04T16:00:00Z' },
  { id: 'a5', doctorId: 'd3', date: '2026-06-10', time: '09:00', patientName: 'Fərid', patientPhone: '+994503333333', status: 'confirmed', createdAt: '2026-06-05T11:00:00Z' },
  { id: 'a6', doctorId: 'd1', date: '2026-06-10', time: '15:00', patientName: 'Aysel', patientPhone: '+994504444444', notes: 'Nəzarət müayinəsi', status: 'confirmed', createdAt: '2026-06-05T12:00:00Z' },
];

export const initialBlogPosts: BlogPost[] = [
  { id: 'b1', title: 'Diş implantları haqqında bilməli olduğunuz hər şey', slug: 'dis-implantlari', content: 'Diş implantları itirilmiş dişləri bərpa etmək üçün ən müasir üsuldur...\n\n• İmplant nədir?\n• Necə qoyulur?\n• Qiymətlər', excerpt: 'İmplantologiya haqqında ən çox verilən suallara cavablar.', imageUrl: '', author: 'SWISSDENT by AQS', tags: ['implant', 'cərrahiyyə'], createdAt: '2026-06-01T10:00:00Z', published: true },
  { id: 'b2', title: 'Diş ağardılması: təhlükəsiz və effektiv üsullar', slug: 'dis-agardilmasi', content: 'Peşəkar diş ağardılması haqqında məlumat...', excerpt: 'Diş ağardılması üsulları və onların təhlükəsizliyi.', imageUrl: '', author: 'SWISSDENT by AQS', tags: ['estetik', 'ağardılma'], createdAt: '2026-06-05T14:00:00Z', published: true },
  { id: 'b3', title: 'Uşaq stomatologiyası: ilk ziyarətə hazırlıq', slug: 'usaq-stomatologiyasi', content: 'Uşağınızı diş həkiminə hazırlamaq üçün məsləhətlər...', excerpt: 'Uşaqlar üçün stomatoloji qəbulu necə rahat keçirmək olar?', imageUrl: '', author: 'SWISSDENT by AQS', tags: ['uşaq', 'pediatriya'], createdAt: '2026-06-10T09:00:00Z', published: true },
];

export const initialGallery: GalleryItem[] = [
  { id: 'g1', title: 'Tam çənə implantasiyası', description: 'All-on-4 üsulu ilə tam çənə bərpası', beforeImage: '', afterImage: '', category: 'İmplantologiya' },
  { id: 'g2', title: 'Hollywood Smile', description: 'Laminate vineerlərlə tam estetik bərpa', beforeImage: '', afterImage: '', category: 'Estetik' },
  { id: 'g3', title: 'Diş ağardılması', description: 'Zoom sistemi ilə 8 ton ağardılma', beforeImage: '', afterImage: '', category: 'Ağardılma' },
  { id: 'g4', title: 'Ortodontik müalicə', description: 'Şəffaf plaşkalarla diş düzəltmə', beforeImage: '', afterImage: '', category: 'Ortodontiya' },
  { id: 'g5', title: 'İmplantla tək diş bərpası', description: 'Tək diş itkisində implantla bərpa', beforeImage: '', afterImage: '', category: 'İmplantologiya' },
  { id: 'g6', title: 'Gülüş dizaynı', description: 'Digital smile design ilə tam gülüş dizaynı', beforeImage: '', afterImage: '', category: 'Estetik' },
];

export const initialTestimonials: Testimonial[] = [
  { id: 't1', name: 'Aysel Məmmədova', text: 'SWISSDENT klinikasında implant əməliyyatı oldum. Çox peşəkar yanaşma, ağrısız prosedur və mükəmməl nəticə. Tövsiyə edirəm!', rating: 5, avatar: '', phone: '+994501234567' },
  { id: 't2', name: 'Kamran Əliyev', text: 'Oğlumu müalicəyə gətirmişdim. Həkimlərin uşaqlarla işləmək bacarığı heyrətamizdir. Oğlum indi qorxmadan diş həkiminə gedir.', rating: 5, avatar: '', phone: '+994507654321' },
  { id: 't3', name: 'Lalə Həsənova', text: 'Hollywood smile etdirdim. Nəticədən çox məmnunam. Təbəssümüm tam dəyişdi. Çox sağ olun!', rating: 5, avatar: '', phone: '+994555555555' },
  { id: 't4', name: 'Rəşad Quliyev', text: 'Peşəkar komanda, müasir avadanlıq və rahat atmosfer. Bakının ən yaxşı klinikalarından biri.', rating: 5, avatar: '', phone: '+994557777777' },
];
