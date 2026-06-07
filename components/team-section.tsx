'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Award, GraduationCap } from 'lucide-react';
import { useClinic } from '@/context/clinic-context';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const fallbackImg = (id: string) => `https://i.pravatar.cc/300?u=${id}`;

export function TeamSection() {
  const { doctors } = useClinic();
  const activeDoctors = doctors.filter((d) => d.isActive).sort((a, b) => a.order - b.order);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="hekimler" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-luxury-900 to-black pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center mb-16"
        >
          <span className="mb-4 inline-block rounded-full border border-brand-red/20 bg-brand-red/10 px-4 py-1.5 text-xs font-medium text-brand-red tracking-wider uppercase">
            Həkimlərimiz
          </span>
          <h2 className="text-4xl font-heading font-bold tracking-tight sm:text-5xl text-white">
            Mütəxəssislərimizlə{' '}
            <span className="text-gradient">Tanış Olun</span>
          </h2>
          <p className="mt-4 text-white/50 font-light">
            Təbəssümünüzə həsr olunmuş təcrübəli mütəxəssislər
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {activeDoctors.map((doctor, i) => (
            <motion.div
              key={doctor.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="group glass-card hover:shadow-2xl hover:shadow-brand-red/5 transition-all duration-500 hover:-translate-y-1 overflow-hidden border-0">
                <div className="h-1 bg-gradient-to-r from-brand-red to-red-600" />
                <CardContent className="p-6">
                  <div className="mb-4 flex items-center gap-4">
                    <div className="h-16 w-16 shrink-0 rounded-2xl overflow-hidden ring-2 ring-brand-red/30">
                      <img src={doctor.photo || fallbackImg(doctor.id)} alt={doctor.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-heading font-semibold text-white truncate">{doctor.name}</h3>
                      <p className="text-sm text-white/50">{doctor.title}</p>
                    </div>
                  </div>

                  <p className="mb-4 text-sm text-white/50 font-light leading-relaxed line-clamp-3">
                    {doctor.bio}
                  </p>

                  <div className="mb-4 flex flex-wrap items-center gap-3 text-xs text-white/40">
                    <span className="flex items-center gap-1">
                      <Award className="h-3.5 w-3.5 text-brand-red" />
                      {doctor.experience} il təcrübə
                    </span>
                    <span className="flex items-center gap-1">
                      <GraduationCap className="h-3.5 w-3.5 text-brand-red" />
                      {doctor.education.length} degrees
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {doctor.education.slice(0, 2).map((edu, i) => (
                      <Badge key={i} variant="secondary" className="text-[10px] bg-white/5 text-white/60 border-0">
                        {edu.split(' — ')[0]}
                      </Badge>
                    ))}
                  </div>

                  <Button variant="outline" size="sm" className="w-full border-white/10 text-white hover:bg-white/10 hover:text-white group" asChild>
                    <Link href={`/hekimler/${doctor.id}`}>
                      Profilə Bax
                      <ArrowRight className="ml-2 h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
