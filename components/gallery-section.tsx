'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useClinic } from '@/context/clinic-context';

export function GallerySection() {
  const { gallery } = useClinic();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="galereya" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-luxury-900 to-black pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center mb-16"
        >
          <span className="mb-4 inline-block rounded-full border border-brand-red/20 bg-brand-red/10 px-4 py-1.5 text-xs font-medium text-brand-red tracking-wider uppercase">
            Qalereya
          </span>
          <h2 className="text-4xl font-heading font-bold tracking-tight sm:text-5xl text-white">
            Əvvəl & Sonra{' '}
            <span className="text-gradient">Dəyişikliklər</span>
          </h2>
          <p className="mt-4 text-white/50 font-light">
            Xəstələrimizin real nəticələri
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => setSelected(i)}
              className="glass-card overflow-hidden cursor-pointer group"
            >
              <div className="aspect-[4/3] bg-luxury-700 flex items-center justify-center relative">
                <div className="text-white/20 text-6xl">🦷</div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-sm font-medium tracking-wider uppercase">
                    Ətraflı
                  </span>
                </div>
                <div className="absolute top-3 left-3 px-2 py-1 rounded-md bg-brand-red/80 text-white text-[10px] font-medium uppercase tracking-wider">
                  {item.category}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-base font-heading font-semibold text-white mb-1">{item.title}</h3>
                <p className="text-sm text-white/50 font-light">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors"
            >
              <X className="h-8 w-8" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); setSelected(selected > 0 ? selected - 1 : gallery.length - 1); }}
              className="absolute left-6 text-white/60 hover:text-white transition-colors"
            >
              <ChevronLeft className="h-10 w-10" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); setSelected(selected < gallery.length - 1 ? selected + 1 : 0); }}
              className="absolute right-6 text-white/60 hover:text-white transition-colors"
            >
              <ChevronRight className="h-10 w-10" />
            </button>

            <motion.div
              key={selected}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card max-w-2xl w-full overflow-hidden"
            >
              <div className="aspect-video bg-luxury-700 flex items-center justify-center">
                <span className="text-8xl">🦷</span>
              </div>
              <div className="p-6">
                <span className="text-xs text-brand-red font-medium uppercase tracking-wider">{gallery[selected].category}</span>
                <h3 className="text-xl font-heading font-bold text-white mt-1">{gallery[selected].title}</h3>
                <p className="text-white/50 mt-2">{gallery[selected].description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
