'use client';

import { useClinic } from '@/context/clinic-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useState } from 'react';

export default function AdminInfoPage() {
  const { info, updateInfo } = useClinic();
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateInfo({ ...info });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Klinika məlumatları</h1>
        <p className="text-sm text-muted-foreground">Saytın əsas məlumatlarını redaktə edin</p>
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-base">Ümumi məlumat</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-xs">Ad</Label>
              <Input value={info.name} onChange={(e) => updateInfo({ name: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Tam ad</Label>
              <Input value={info.nameFull} onChange={(e) => updateInfo({ nameFull: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Şüar</Label>
              <Input value={info.slogan} onChange={(e) => updateInfo({ slogan: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Telefon</Label>
              <Input value={info.phone} onChange={(e) => updateInfo({ phone: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Telefon (göstərilən)</Label>
              <Input value={info.phoneDisplay} onChange={(e) => updateInfo({ phoneDisplay: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Email</Label>
              <Input value={info.email} onChange={(e) => updateInfo({ email: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Ünvan</Label>
              <Input value={info.address} onChange={(e) => updateInfo({ address: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">İş saatları</Label>
              <Input value={info.workingHours} onChange={(e) => updateInfo({ workingHours: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Instagram</Label>
              <Input value={info.instagram} onChange={(e) => updateInfo({ instagram: e.target.value })} />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label className="text-xs">Haqqında mətni</Label>
              <textarea value={info.about} onChange={(e) => updateInfo({ about: e.target.value })}
                className="flex min-h-[120px] w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Qısa təsvir</Label>
              <Input value={info.description} onChange={(e) => updateInfo({ description: e.target.value })} />
            </div>
          </div>
          <Button className="mt-4" onClick={handleSave}>
            {saved ? 'Yadda saxlanıldı ✓' : 'Yadda saxla'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
