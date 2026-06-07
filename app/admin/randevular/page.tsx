'use client';

import { useState } from 'react';
import { useClinic } from '@/context/clinic-context';
import { formatDateDisplay } from '@/lib/utils';
import type { Appointment } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import {
  CheckCircle2,
  XCircle,
  Search,
  CalendarDays,
} from 'lucide-react';
import { Input } from '@/components/ui/input';

const statusLabels: Record<string, string> = {
  confirmed: 'Təsdiqlənmiş',
  completed: 'Tamamlanmış',
  cancelled: 'Ləğv edilmiş',
};

const statusColors: Record<string, 'success' | 'default' | 'destructive'> = {
  confirmed: 'success',
  completed: 'default',
  cancelled: 'destructive',
};

export default function AdminAppointmentsPage() {
  const { appointments, doctors, updateAppointment } = useClinic();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  const filtered = appointments.filter((a) => {
    const doc = doctors.find((d) => d.id === a.doctorId);
    const nameMatch =
      a.patientName.toLowerCase().includes(search.toLowerCase()) ||
      (doc?.name || '').toLowerCase().includes(search.toLowerCase());
    const statusMatch = !filterStatus || a.status === filterStatus;
    return nameMatch && statusMatch;
  });

  const sorted = [...filtered].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Randevular</h1>
        <p className="text-sm text-muted-foreground">
          {appointments.filter((a) => a.status === 'confirmed').length} aktiv
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Həkim və ya xəstə adı..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-1.5">
          {['', 'confirmed', 'completed', 'cancelled'].map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                filterStatus === s
                  ? 'border-brand-red bg-brand-red/10 bg-brand-red/10 text-brand-red dark:text-brand-red/40'
                  : 'border-border hover:border-brand-red/40'
              }`}
            >
              {s ? statusLabels[s] : 'Hamısı'}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {sorted.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-8">
            Randevu yoxdur
          </p>
        )}

        {sorted.map((a) => {
          const doc = doctors.find((d) => d.id === a.doctorId);
          return (
            <Card key={a.id} className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-10 w-10 shrink-0 rounded-full overflow-hidden ring-2 ring-brand-red/30">
                      <img src={`https://i.pravatar.cc/100?u=${a.patientName}`} alt={a.patientName} className="h-full w-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">
                        {a.patientName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {doc?.name || 'Naməlum'} · {a.patientPhone}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        <CalendarDays className="inline h-3 w-3 mr-1" />
                        {formatDateDisplay(a.date)} · {a.time}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      value={a.status}
                      onChange={(e) =>
                        updateAppointment(a.id, {
                          status: e.target.value as Appointment['status'],
                        })
                      }
                      className="rounded-lg border border-input bg-transparent px-2 py-1 text-xs shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      <option value="confirmed">Təsdiqlənmiş</option>
                      <option value="completed">Tamamlanmış</option>
                      <option value="cancelled">Ləğv edilmiş</option>
                    </select>
                  </div>
                </div>

                {a.notes && (
                  <p className="mt-2 text-xs text-muted-foreground border-t border-border/50 pt-2">
                    Qeyd: {a.notes}
                  </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
