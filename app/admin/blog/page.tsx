'use client';

import { useState } from 'react';
import { Plus, Pencil, Trash2, Calendar, Eye, EyeOff } from 'lucide-react';
import { useClinic } from '@/context/clinic-context';
import { ImageUpload } from '@/components/image-upload';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface BlogForm {
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  imageUrl: string;
  author: string;
  tags: string;
  published: boolean;
}

const emptyForm: BlogForm = {
  title: '', slug: '', content: '', excerpt: '',
  imageUrl: '', author: '', tags: '', published: true,
};

export default function AdminBlogPage() {
  const { blogPosts, addBlogPost, updateBlogPost, deleteBlogPost } = useClinic();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<BlogForm>(emptyForm);

  const resetForm = () => { setForm(emptyForm); setEditingId(null); setShowForm(false); };

  const handleEdit = (id: string) => {
    const p = blogPosts.find((x) => x.id === id);
    if (!p) return;
    setForm({ title: p.title, slug: p.slug, content: p.content, excerpt: p.excerpt, imageUrl: p.imageUrl, author: p.author, tags: p.tags.join(', '), published: p.published });
    setEditingId(id);
    setShowForm(true);
  };

  const handleSave = () => {
    const data = {
      title: form.title,
      slug: form.slug || form.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
      content: form.content,
      excerpt: form.excerpt,
      imageUrl: form.imageUrl,
      author: form.author,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      published: form.published,
      createdAt: editingId ? blogPosts.find((p) => p.id === editingId)?.createdAt || new Date().toISOString() : new Date().toISOString(),
    };
    if (editingId) {
      updateBlogPost(editingId, data);
    } else {
      addBlogPost(data);
    }
    resetForm();
  };

  const sorted = [...blogPosts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Bloq</h1>
          <p className="text-sm text-muted-foreground">{blogPosts.filter((p) => p.published).length} nəşr olunmuş</p>
        </div>
        <Button onClick={() => { resetForm(); setShowForm(true); }}>
          <Plus className="mr-2 h-4 w-4" /> Yeni məqalə
        </Button>
      </div>

      {showForm && (
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-base">{editingId ? 'Məqaləni düzəliş et' : 'Yeni məqalə'}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label className="text-xs">Başlıq</Label>
                <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value, slug: editingId ? form.slug : e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') })} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Slug (link)</Label>
                <Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label className="text-xs">Qısa məzmun</Label>
                <textarea
                  value={form.excerpt}
                  onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                  className="flex min-h-[60px] w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label className="text-xs">Məzmun</Label>
                <textarea
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  className="flex min-h-[200px] w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring font-mono"
                  placeholder="Hər sətir bir paraqraf. • ilə başlayan sətirlər listə çevrilir."
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Müəllif</Label>
                <Input value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Taqlar (vergüllə ayırın)</Label>
                <Input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="implant, estetik, müalicə" />
              </div>
              <div className="sm:col-span-2">
                <ImageUpload value={form.imageUrl} onChange={(url) => setForm({ ...form, imageUrl: url })} />
              </div>
              <div className="flex items-center gap-3">
                <input type="checkbox" id="blog-pub" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} className="rounded" />
                <Label htmlFor="blog-pub" className="text-xs">Nəşr olunsun</Label>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <Button onClick={handleSave} disabled={!form.title}>{editingId ? 'Yadda saxla' : 'Əlavə et'}</Button>
              <Button variant="outline" onClick={resetForm}>Ləğv et</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-3">
        {sorted.map((p) => (
          <Card key={p.id} className="glass-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  {p.imageUrl ? (
                    <img src={p.imageUrl} alt="" className="h-12 w-12 shrink-0 rounded-lg object-cover" />
                  ) : (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-muted text-xl">🦷</div>
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-sm truncate">{p.title}</p>
                      {p.published ? <Eye className="h-3.5 w-3.5 text-green-500" /> : <EyeOff className="h-3.5 w-3.5 text-muted-foreground" />}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                      <Calendar className="h-3 w-3" />
                      {new Date(p.createdAt).toISOString().slice(0, 10)}
                      <span>·</span>
                      <span>{p.author}</span>
                    </div>
                    <div className="flex gap-1 mt-1">
                      {p.tags.map((t) => <Badge key={t} variant="secondary" className="text-[10px]">#{t}</Badge>)}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <Button variant="ghost" size="sm" onClick={() => handleEdit(p.id)}><Pencil className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="sm" onClick={() => { if (window.confirm('Silmək?')) deleteBlogPost(p.id); }}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
