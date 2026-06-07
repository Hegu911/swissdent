'use client';

import { useState } from 'react';
import { Plus, Pencil, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import { useClinic } from '@/context/clinic-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ServiceForm {
  title: string;
  description: string;
  iconName: string;
  price: string;
  order: number;
}

const emptyForm: ServiceForm = { title: '', description: '', iconName: 'Sparkles', price: '', order: 1 };

const iconOptions = ['Brain', 'Sparkles', 'Ruler', 'Sun', 'Zap', 'Baby', 'Activity', 'Shield', 'Heart', 'Smile'];

export default function AdminServicesPage() {
  const { services, addService, updateService, deleteService } = useClinic();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ServiceForm>(emptyForm);

  const resetForm = () => { setForm(emptyForm); setEditingId(null); setShowForm(false); };

  const handleEdit = (id: string) => {
    const s = services.find((x) => x.id === id);
    if (!s) return;
    setForm({ title: s.title, description: s.description, iconName: s.iconName, price: s.price, order: s.order });
    setEditingId(id);
    setShowForm(true);
  };

  const handleSave = () => {
    const data = { title: form.title, description: form.description, iconName: form.iconName, price: form.price, order: form.order };
    if (editingId) {
      updateService(editingId, data);
    } else {
      addService(data);
    }
    resetForm();
  };

  const sorted = [...services].sort((a, b) => a.order - b.order);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Xidmətlər</h1>
          <p className="text-sm text-muted-foreground">{services.length} xidmət</p>
        </div>
        <Button onClick={() => { resetForm(); setShowForm(true); }}><Plus className="mr-2 h-4 w-4" /> Yeni xidmət</Button>
      </div>

      {showForm && (
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-base">{editingId ? 'Xidməti düzəliş et' : 'Yeni xidmət'}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label className="text-xs">Başlıq</Label>
                <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Qiymət aralığı</Label>
                <Input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="100₼ - 500₼" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">İkon</Label>
                <select value={form.iconName} onChange={(e) => setForm({ ...form, iconName: e.target.value })}
                  className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                  {iconOptions.map((ico) => <option key={ico} value={ico}>{ico}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Sıra</Label>
                <Input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label className="text-xs">Təsvir</Label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="flex min-h-[80px] w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <Button onClick={handleSave} disabled={!form.title}>{editingId ? 'Yadda saxla' : 'Əlavə et'}</Button>
              <Button variant="outline" onClick={resetForm}>Ləğv et</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-2">
        {sorted.map((s) => (
          <Card key={s.id} className="glass-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-red/10 bg-brand-red/10 text-brand-red text-sm">#{s.order}</span>
                  <div>
                    <p className="text-sm font-medium">{s.title}</p>
                    <p className="text-xs text-muted-foreground">{s.price} · {s.iconName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm" onClick={() => handleEdit(s.id)}><Pencil className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="sm" onClick={() => { if (window.confirm('Silmək?')) deleteService(s.id); }}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
