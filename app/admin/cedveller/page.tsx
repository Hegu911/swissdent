'use client';

import { useState } from 'react';
import { useClinic } from '@/context/clinic-context';
import { getDayName } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Pencil, Trash2, Clock } from 'lucide-react';

const dayOptions = [
  { value: 1, label: 'Bazar ertəsi' },
  { value: 2, label: 'Çərşənbə axşamı' },
  { value: 3, label: 'Çərşənbə' },
  { value: 4, label: 'Cümə axşamı' },
  { value: 5, label: 'Cümə' },
  { value: 6, label: 'Şənbə' },
  { value: 7, label: 'Bazar' },
];

interface ScheduleForm {
  doctorId: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  slotDuration: number;
  isActive: boolean;
}

const emptyForm: ScheduleForm = {
  doctorId: '',
  dayOfWeek: 1,
  startTime: '09:00',
  endTime: '17:00',
  slotDuration: 30,
  isActive: true,
};

export default function AdminSchedulesPage() {
  const { doctors, schedules, addSchedule, updateSchedule, deleteSchedule } =
    useClinic();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ScheduleForm>(emptyForm);
  const [filterDoctor, setFilterDoctor] = useState('');

  const filteredSchedules = filterDoctor
    ? schedules.filter((s) => s.doctorId === filterDoctor)
    : schedules;

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (id: string) => {
    const s = schedules.find((x) => x.id === id);
    if (!s) return;
    setForm({
      doctorId: s.doctorId,
      dayOfWeek: s.dayOfWeek,
      startTime: s.startTime,
      endTime: s.endTime,
      slotDuration: s.slotDuration,
      isActive: s.isActive,
    });
    setEditingId(id);
    setShowForm(true);
  };

  const handleSave = () => {
    const data = {
      doctorId: form.doctorId,
      dayOfWeek: form.dayOfWeek,
      startTime: form.startTime,
      endTime: form.endTime,
      slotDuration: form.slotDuration,
      isActive: form.isActive,
    };

    if (editingId) {
      updateSchedule(editingId, data);
    } else {
      addSchedule(data);
    }
    resetForm();
  };

  const activeDoctors = doctors.filter((d) => d.isActive);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">İş cədvəlləri</h1>
          <p className="text-sm text-muted-foreground">
            {schedules.filter((s) => s.isActive).length} aktiv cədvəl
          </p>
        </div>
        <Button onClick={() => { resetForm(); setShowForm(true); }}>
          <Plus className="mr-2 h-4 w-4" /> Yeni cədvəl
        </Button>
      </div>

      {/* Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setFilterDoctor('')}
          className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
            !filterDoctor ? 'border-brand-red bg-brand-red/10 bg-brand-red/10 text-brand-red dark:text-brand-red/40' : 'border-border hover:border-brand-red/40'
          }`}
        >
          Hamısı
        </button>
        {activeDoctors.map((doc) => (
          <button
            key={doc.id}
            onClick={() => setFilterDoctor(doc.id)}
            className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
              filterDoctor === doc.id ? 'border-brand-red bg-brand-red/10 bg-brand-red/10 text-brand-red dark:text-brand-red/40' : 'border-border hover:border-brand-red/40'
            }`}
          >
            {doc.name}
          </button>
        ))}
      </div>

      {showForm && (
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-base">
              {editingId ? 'Cədvəli düzəliş et' : 'Yeni cədvəl'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-1.5">
                <Label className="text-xs">Həkim</Label>
                <select
                  value={form.doctorId}
                  onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
                  className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  <option value="">Seçin</option>
                  {activeDoctors.map((doc) => (
                    <option key={doc.id} value={doc.id}>{doc.name}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Gün</Label>
                <select
                  value={form.dayOfWeek}
                  onChange={(e) => setForm({ ...form, dayOfWeek: Number(e.target.value) })}
                  className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  {dayOptions.map((d) => (
                    <option key={d.value} value={d.value}>{d.label}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Müddət (dəq)</Label>
                <Input
                  type="number"
                  value={form.slotDuration}
                  onChange={(e) => setForm({ ...form, slotDuration: Number(e.target.value) })}
                  placeholder="30"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Başlama vaxtı</Label>
                <Input
                  type="time"
                  value={form.startTime}
                  onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Bitmə vaxtı</Label>
                <Input
                  type="time"
                  value={form.endTime}
                  onChange={(e) => setForm({ ...form, endTime: e.target.value })}
                />
              </div>
              <div className="flex items-center gap-3 pt-6">
                <input
                  type="checkbox"
                  id="sched-active"
                  checked={form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  className="rounded"
                />
                <Label htmlFor="sched-active" className="text-xs">Aktiv</Label>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <Button onClick={handleSave} disabled={!form.doctorId}>
                {editingId ? 'Yadda saxla' : 'Əlavə et'}
              </Button>
              <Button variant="outline" onClick={resetForm}>Ləğv et</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        {filteredSchedules.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-8">
            Cədvəl yoxdur
          </p>
        )}

        {activeDoctors
          .filter((d) => !filterDoctor || d.id === filterDoctor)
          .map((doc) => {
            const docSchedules = filteredSchedules.filter(
              (s) => s.doctorId === doc.id
            );
            if (docSchedules.length === 0) return null;

            return (
              <Card key={doc.id} className="glass-card">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 shrink-0 rounded-lg overflow-hidden ring-2 ring-brand-red/30">
                      <img src={doc.photo || `https://i.pravatar.cc/300?u=${doc.id}`} alt={doc.name} className="h-full w-full object-cover" />
                    </div>
                    <CardTitle className="text-sm">{doc.name}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {dayOptions.map((day) => {
                      const s = docSchedules.find(
                        (x) => x.dayOfWeek === day.value
                      );
                      return (
                        <div
                          key={day.value}
                          className="flex items-center justify-between rounded-lg border border-border/50 px-3 py-2"
                        >
                          <span className="text-xs font-medium">
                            {day.label}
                          </span>
                          {s ? (
                            <div className="flex items-center gap-2">
                              <Badge
                                variant={s.isActive ? 'success' : 'secondary'}
                                className="text-[10px]"
                              >
                                <Clock className="mr-1 h-3 w-3" />
                                {s.startTime}–{s.endTime} · hər{' '}
                                {s.slotDuration}dəq
                              </Badge>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-7 w-7"
                                onClick={() => handleEdit(s.id)}
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-7 w-7"
                                onClick={() => {
                                  if (window.confirm('Silmək?'))
                                    deleteSchedule(s.id);
                                }}
                              >
                                <Trash2 className="h-3.5 w-3.5 text-destructive" />
                              </Button>
                            </div>
                          ) : (
                            <span className="text-xs text-muted-foreground">
                              İstirahət
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            );
          })}
      </div>
    </div>
  );
}
