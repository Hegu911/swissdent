'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Activity, Heart, Sparkles, Sun, Ruler, Brain } from 'lucide-react';
import { useClinic } from '@/context/clinic-context';

const iconMap: Record<string, React.ElementType> = {
  Brain, Sparkles, Sun, Ruler, Heart, Activity,
};

export function ServicesSection() {
  const { services } = useClinic();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="xidmetler" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-luxury-900 to-black pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center mb-16"
        >
          <span className="mb-4 inline-block rounded-full border border-brand-red/20 bg-brand-red/10 px-4 py-1.5 text-xs font-medium text-brand-red tracking-wider uppercase">
            Xidmətlərimiz
          </span>
          <h2 className="text-4xl font-heading font-bold tracking-tight sm:text-5xl text-white">
            Premium{' '}
            <span className="text-gradient">Stomatoloji Xidmətlər</span>
          </h2>
          <p className="mt-4 text-white/50 font-light">
            SWISSDENT dəqiqliyi və müasir texnologiya ilə tam stomatoloji qulluq
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.sort((a, b) => a.order - b.order).map((service, i) => {
            const Icon = iconMap[service.iconName] || Activity;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-brand-red/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative glass-card p-6 h-full transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-red/10 cursor-default">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red group-hover:bg-brand-red group-hover:text-white transition-all duration-500">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-white/50 font-light leading-relaxed">
                    {service.description}
                  </p>
                  <div className="mt-4 pt-4 border-t border-white/5">
                    <span className="text-sm text-brand-red font-semibold">{service.price}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
