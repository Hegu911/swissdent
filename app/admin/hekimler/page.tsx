'use client';

import { useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { useClinic } from '@/context/clinic-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { ImageUpload } from '@/components/image-upload';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface DoctorForm {
  name: string;
  title: string;
  specialty: string;
  bio: string;
  education: string;
  experience: number;
  photo: string;
  isActive: boolean;
  order: number;
}

const emptyForm: DoctorForm = {
  name: '',
  title: '',
  specialty: '',
  bio: '',
  education: '',
  experience: 0,
  photo: '',
  isActive: true,
  order: 1,
};

const fallbackImg = (id: string) => `https://i.pravatar.cc/300?u=${id}`;

export default function AdminDoctorsPage() {
  const { doctors, addDoctor, updateDoctor, deleteDoctor } = useClinic();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<DoctorForm>(emptyForm);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (id: string) => {
    const doc = doctors.find((d) => d.id === id);
    if (!doc) return;
    setForm({
      name: doc.name,
      title: doc.title,
      specialty: doc.specialty,
      bio: doc.bio,
      education: doc.education.join('\n'),
      experience: doc.experience,
      photo: doc.photo,
      isActive: doc.isActive,
      order: doc.order,
    });
    setEditingId(id);
    setShowForm(true);
  };

  const handleSave = () => {
    const data = {
      name: form.name,
      title: form.title,
      specialty: form.specialty,
      bio: form.bio,
      education: form.education.split('\n').filter(Boolean),
      experience: form.experience,
      photo: form.photo,
      isActive: form.isActive,
      order: form.order,
    };

    if (editingId) {
      updateDoctor(editingId, data);
    } else {
      addDoctor(data);
    }
    resetForm();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Bu həkimi silmək istədiyinizə əmin misiniz?')) {
      deleteDoctor(id);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Həkimlər</h1>
          <p className="text-sm text-muted-foreground">
            {doctors.filter((d) => d.isActive).length} aktiv həkim
          </p>
        </div>
        <Button onClick={() => { resetForm(); setShowForm(true); }}>
          <Plus className="mr-2 h-4 w-4" /> Yeni həkim
        </Button>
      </div>

      {showForm && (
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-base">
              {editingId ? 'Həkimi düzəliş et' : 'Yeni həkim əlavə et'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <ImageUpload
                  value={form.photo}
                  onChange={(v) => setForm({ ...form, photo: v })}
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Ad</Label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Dr. Ad Soyad" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Vəzifə</Label>
                <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Baş həkim" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">İxtisas</Label>
                <Input value={form.specialty} onChange={(e) => setForm({ ...form, specialty: e.target.value })} placeholder="Cərrahi implantologiya" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Təcrübə (il)</Label>
                <Input type="number" value={form.experience} onChange={(e) => setForm({ ...form, experience: Number(e.target.value) })} />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label className="text-xs">Bio</Label>
                <textarea
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  className="flex min-h-[80px] w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  placeholder="Həkim haqqında qısa məlumat"
                />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label className="text-xs">Təhsil (hər sətir bir təhsil)</Label>
                <textarea
                  value={form.education}
                  onChange={(e) => setForm({ ...form, education: e.target.value })}
                  className="flex min-h-[80px] w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  placeholder="Universitet adı 1&#10;Universitə adı 2"
                />
              </div>
              <div className="flex items-center gap-4">
                <Label className="text-xs">Aktiv</Label>
                <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} className="rounded" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Sıra</Label>
                <Input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} />
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <Button onClick={handleSave} disabled={!form.name}>
                {editingId ? 'Yadda saxla' : 'Əlavə et'}
              </Button>
              <Button variant="outline" onClick={resetForm}>Ləğv et</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-3">
        {[...doctors].sort((a, b) => a.order - b.order).map((doc) => (
          <Card key={doc.id} className="glass-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 shrink-0 rounded-xl overflow-hidden ring-2 ring-brand-red/30">
                    <img src={doc.photo || fallbackImg(doc.id)} alt={doc.name} className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-sm">{doc.name}</p>
                      {doc.isActive ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5 text-muted-foreground" />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{doc.title} · {doc.experience} il</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm" onClick={() => handleEdit(doc.id)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(doc.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
