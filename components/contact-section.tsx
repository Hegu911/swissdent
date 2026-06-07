'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Globe } from 'lucide-react';
import { useClinic } from '@/context/clinic-context';
import { Card, CardContent } from '@/components/ui/card';

export function ContactSection() {
  const { info } = useClinic();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="elaqe" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-luxury-900 to-black pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center mb-16"
        >
          <span className="mb-4 inline-block rounded-full border border-brand-red/20 bg-brand-red/10 px-4 py-1.5 text-xs font-medium text-brand-red tracking-wider uppercase">
            Əlaqə
          </span>
          <h2 className="text-4xl font-heading font-bold tracking-tight sm:text-5xl text-white">
            Əlaqə{' '}
            <span className="text-gradient">Saxlayın</span>
          </h2>
          <p className="mt-4 text-white/50 font-light">
            Biz sizə kömək etmək üçün buradayıq
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-2xl border border-white/5 shadow-lg h-80 bg-luxury-800 flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin className="mx-auto h-10 w-10 text-white/20 mb-3" />
                <p className="text-sm text-white/40">{info.address}</p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(info.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-sm text-brand-red hover:underline"
                >
                  Google Maps-də aç
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="glass-card border-white/5">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-heading font-semibold text-white">Qaynar xətt</p>
                      <a href="tel:*3200" className="text-lg font-bold text-brand-red">*3200</a>
                      <p className="text-xs text-white/30 mt-1">{info.phoneDisplay} / {info.phoneAltDisplay}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="glass-card border-white/5">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-heading font-semibold text-white">E-poçt</p>
                      <a href={`mailto:${info.email}`} className="text-sm text-white/50 hover:text-brand-red transition-colors">{info.email}</a>
                      <p className="text-xs text-white/30 mt-1">24 saat ərzində cavab veririk</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card className="glass-card border-white/5">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-heading font-semibold text-white">İş saatları</p>
                      <p className="text-sm text-white/50">{info.workingHours}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card className="glass-card border-white/5">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                      <Globe className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-heading font-semibold text-white">Vebsayt</p>
                      <a href={`https://${info.website}`} target="_blank" rel="noopener noreferrer" className="text-sm text-white/50 hover:text-brand-red transition-colors">{info.website}</a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
