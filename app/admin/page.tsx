'use client';

import Link from 'next/link';
import { Users, CalendarDays, Clock, Activity, BookOpen, Stethoscope, ArrowRight } from 'lucide-react';
import { useClinic } from '@/context/clinic-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function AdminDashboard() {
  const { doctors, appointments, schedules, services, blogPosts } = useClinic();

  const activeDoctors = doctors.filter((d) => d.isActive).length;
  const confirmedAppointments = appointments.filter((a) => a.status === 'confirmed').length;
  const totalSchedules = schedules.filter((s) => s.isActive).length;
  const publishedPosts = blogPosts.filter((p) => p.published).length;

  const todayStr = new Date().toISOString().slice(0, 10);
  const todayAppointments = appointments.filter((a) => a.date === todayStr);

  const recentAppointments = [...appointments]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const stats = [
    { label: 'Aktiv həkim', value: activeDoctors, icon: Users, color: 'brand-red', href: '/admin/hekimler' },
    { label: 'Təsdiqlənmiş randevu', value: confirmedAppointments, icon: CalendarDays, color: 'from-green-500 to-emerald-500', href: '/admin/randevular' },
    { label: 'Aktiv cədvəl', value: totalSchedules, icon: Clock, color: 'from-amber-500 to-orange-500', href: '/admin/cedveller' },
    { label: 'Xidmətlər', value: services.length, icon: Stethoscope, color: 'from-purple-500 to-pink-500', href: '/admin/xidmetler' },
    { label: 'Bloq məqaləsi', value: publishedPosts, icon: BookOpen, color: 'from-rose-500 to-red-500', href: '/admin/blog' },
    { label: 'Bugünkü randevu', value: todayAppointments.length, icon: Activity, color: 'from-cyan-500 to-blue-500', href: '/admin/randevular' },
  ];

  return (
    <div className="p-6 space-y-8">
      <div>
        <h1 className="text-2xl font-bold">İdarə paneli</h1>
        <p className="text-muted-foreground">Klinika məlumatlarına ümumi baxış</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href}>
            <Card className="glass-card hover:shadow-xl transition-all hover:-translate-y-0.5 cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold mt-0.5">{stat.value}</p>
                  </div>
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-md`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Son randevular</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/randevular">Hamısı <ArrowRight className="ml-1 h-3.5 w-3.5" /></Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentAppointments.length > 0 ? (
              <div className="space-y-2">
                {recentAppointments.map((a) => {
                  const doctor = doctors.find((d) => d.id === a.doctorId);
                  return (
                    <div key={a.id} className="flex items-center justify-between rounded-lg border border-border/50 p-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">{a.patientName}</p>
                        <p className="text-xs text-muted-foreground">{doctor?.name} — {a.date}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 ml-2">
                        <span className="text-xs text-muted-foreground">{a.time}</span>
                        <Badge variant={a.status === 'confirmed' ? 'success' : a.status === 'completed' ? 'default' : 'destructive'} className="text-[10px]">
                          {a.status === 'confirmed' ? 'Təsdiq' : a.status === 'completed' ? 'Tamam' : 'Ləğv'}
                        </Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : <p className="py-8 text-center text-sm text-muted-foreground">Hələ randevu yoxdur</p>}
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-base">Həkimlər</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {doctors.filter((d) => d.isActive).sort((a, b) => a.order - b.order).slice(0, 5).map((doc) => (
                <div key={doc.id} className="flex items-center justify-between rounded-lg border border-border/50 p-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br brand-red text-xs font-bold text-white">
                      {doc.name.split(' ').filter((_, i, a) => i === 0 || i === a.length - 1).map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">{doc.specialty}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" size="sm" className="w-full mt-3" asChild>
              <Link href="/admin/hekimler">Həkimləri idarə et</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
