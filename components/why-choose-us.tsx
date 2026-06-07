'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Smile, Shield, Activity } from 'lucide-react';
import { useClinic } from '@/context/clinic-context';

const iconMap: Record<string, React.ElementType> = {
  'Xoşbəxt xəstə': Smile,
  'İllik təcrübə': Award,
  'Müasir avadanlıq': Activity,
  'İsveçrə standartları': Shield,
};

export function WhyChooseUs() {
  const { info } = useClinic();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-luxury-800 to-black" />
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-brand-red/3 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center mb-16"
        >
          <span className="mb-4 inline-block rounded-full border border-brand-red/20 bg-brand-red/10 px-4 py-1.5 text-xs font-medium text-brand-red tracking-wider uppercase">
            Why Choose Us
          </span>
          <h2 className="text-4xl font-heading font-bold tracking-tight sm:text-5xl text-white">
            Why{' '}
            <span className="text-gradient">SWISSDENT?</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {info.stats.map((stat, i) => {
            const Icon = iconMap[stat.label] || Shield;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-8 text-center group hover:border-brand-red/20 transition-all duration-500"
              >
                <div className="mb-4 mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-red/10 text-brand-red group-hover:bg-brand-red group-hover:text-white transition-all duration-500">
                  <Icon className="h-7 w-7" />
                </div>
                <p className="text-3xl font-heading font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-white/50">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
