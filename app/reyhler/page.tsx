'use client';

import { useState, useEffect } from 'react';
import { Star, Quote, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { useClinic } from '@/context/clinic-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

const STORAGE_KEY = 'swissdent_review_submitted';

export default function ReyhlerPage() {
  const { testimonials, addTestimonial } = useClinic();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [hoverRating, setHoverRating] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [alreadySubmitted, setAlreadySubmitted] = useState(false);

  useEffect(() => {
    const flag = localStorage.getItem(STORAGE_KEY);
    if (flag === 'true') setAlreadySubmitted(true);
  }, []);

  const phoneExists = (p: string) =>
    testimonials.some((t) => t.phone && t.phone.replace(/\s/g, '') === p.replace(/\s/g, ''));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !phone.trim() || !text.trim()) {
      setError('Zəhmət olmasa bütün məcburi xanaları doldurun');
      return;
    }
    if (phoneExists(phone)) {
      setError('Bu telefon nömrəsi ilə artıq rəy göndərilib');
      return;
    }

    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));

    addTestimonial({ name: name.trim(), phone, text: text.trim(), rating, avatar: '' });
    localStorage.setItem(STORAGE_KEY, 'true');
    setSubmitted(true);
    setAlreadySubmitted(true);
    setSubmitting(false);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gradient-to-b from-black via-luxury-900 to-black">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="mb-4 inline-block rounded-full border border-brand-red/20 bg-brand-red/10 px-4 py-1.5 text-xs font-medium text-brand-red tracking-wider uppercase">
            Rəylər
          </span>
          <h1 className="text-4xl font-heading font-bold tracking-tight sm:text-5xl text-white">
            Xəstələrimiz <span className="text-gradient">Nə Deyir</span>
          </h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3 space-y-4">
            {testimonials.length === 0 && (
              <p className="text-white/40 text-center py-12">Hələ rəy yoxdur</p>
            )}
            {testimonials.map((t) => (
              <Card key={t.id} className="glass-card">
                <CardContent className="p-5 sm:p-6">
                  <Quote className="h-6 w-6 text-brand-red/20 mb-3" />
                  <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-4">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-brand-red/10 flex items-center justify-center text-xs font-bold text-brand-red">
                        {t.name.charAt(0)}
                      </div>
                      <span className="text-sm font-medium text-white">{t.name}</span>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-brand-red text-brand-red" />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-24">
              <Card className="glass-card">
                <CardContent className="p-5 sm:p-6">
                  {alreadySubmitted ? (
                    <div className="text-center py-6">
                      <CheckCircle2 className="h-12 w-12 text-brand-red mx-auto mb-3" />
                      <h3 className="text-lg font-heading font-semibold text-white mb-1">
                        {submitted ? 'Rəyiniz qeydə alındı!' : 'Siz artıq rəy göndərmisiniz'}
                      </h3>
                      <p className="text-sm text-white/50">
                        {submitted
                          ? 'Təşəkkür edirik. Rəyiniz admin tərəfindən təsdiqləndikdən sonra dərc olunacaq.'
                          : 'Hər istifadəçi yalnız bir dəfə rəy göndərə bilər.'}
                      </p>
                    </div>
                  ) : (
                    <>
                      <h3 className="mb-4 font-heading font-semibold text-white">
                        Rəy Bildir
                      </h3>
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                          <label className="text-xs text-white/30 mb-1.5 block">Ad, Soyad *</label>
                          <Input
                            className="bg-white/5 border-white/10 text-white placeholder:text-white/30 h-10 text-sm"
                            placeholder="Ad, Soyad"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="text-xs text-white/30 mb-1.5 block">Telefon *</label>
                          <Input
                            className="bg-white/5 border-white/10 text-white placeholder:text-white/30 h-10 text-sm"
                            placeholder="+994 XX XXX XX XX"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="text-xs text-white/30 mb-1.5 block">Qiymətləndirmə</label>
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setRating(star)}
                                onMouseEnter={() => setHoverRating(star)}
                                onMouseLeave={() => setHoverRating(0)}
                                className="p-0.5 transition-transform hover:scale-110"
                              >
                                <Star
                                  className={`h-6 w-6 ${
                                    star <= (hoverRating || rating)
                                      ? 'fill-brand-red text-brand-red'
                                      : 'text-white/20'
                                  }`}
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <label className="text-xs text-white/30 mb-1.5 block">Rəyiniz *</label>
                          <textarea
                            className="flex min-h-[100px] w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white shadow-sm placeholder:text-white/30 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-red resize-y"
                            placeholder="Təəssüratlarınızı paylaşın..."
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                          />
                        </div>
                        {error && (
                          <div className="flex items-center gap-2 text-xs text-red-400 bg-red-400/10 rounded-lg px-3 py-2">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            {error}
                          </div>
                        )}
                        <Button
                          type="submit"
                          className="w-full bg-brand-red hover:bg-red-600 text-white h-10 gap-2"
                          disabled={submitting}
                        >
                          {submitting ? 'Göndərilir...' : (
                            <>
                              <Send className="h-4 w-4" />
                              Rəy Göndər
                            </>
                          )}
                        </Button>
                      </form>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
