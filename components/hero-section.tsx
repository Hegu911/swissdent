'use client';

import Link from 'next/link';
import { ArrowRight, Calendar, Shield, Star, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(227,6,19,0.08)_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(176,176,176,0.03)_0%,_transparent_50%)]" />

      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-red/5 blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-brand-red/5 blur-[100px]" />

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-red/30 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center min-h-[80vh]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-red/20 bg-brand-red/10 px-4 py-1.5 text-sm text-brand-red backdrop-blur-sm">
              <Shield className="h-4 w-4" />
              <span>İsveçrə Keyfiyyətli Stomatologiya</span>
            </div>

            <h1 className="mb-4 text-5xl font-heading font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              İsveçrə Keyfiyyətli
              <br />
              <span className="text-gradient">Stomatologiya</span>
            </h1>

            <p className="mb-8 text-lg text-white/60 sm:text-xl max-w-xl font-light">
              Müasir Stomatologiya, Gözəl Təbəssümlər, Peşəkar Qulluq
            </p>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-brand-red hover:bg-red-600 text-white shadow-xl shadow-brand-red/30 animate-glow-pulse" asChild>
                <Link href="/qeydiyyat">
                  <Calendar className="mr-2 h-5 w-5" />
                  Qeydiyyatdan Keç
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm" asChild>
                <Link href="/elaqe">
                  Əlaqə
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.32, 0.72, 0, 1] }}
              className="mt-10 flex flex-wrap gap-6 text-sm text-white/50"
            >
              <span className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-brand-red text-brand-red" />
                5000+ Xoşbəxt Xəstə
              </span>
              <span className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-brand-red" />
                10+ İllik Təcrübə
              </span>
              <span className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-brand-red" />
                İsveçrə Standartları
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.32, 0.72, 0, 1] }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative">
              <div className="h-[500px] w-[420px] rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-xl shadow-2xl shadow-black/50 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-red/5 to-transparent" />
                <div className="text-center relative z-10">
                  <img src="/logo.png" alt="SWISSDENT by AQS" className="h-24 w-auto mx-auto mb-4" />
                  <div className="mt-4 h-px w-16 mx-auto bg-brand-red/40" />
                  <p className="mt-4 text-white/30 text-xs tracking-wider">Premium Stomatologiya</p>
                </div>
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-red/20 to-transparent" />
              </div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute -bottom-4 -left-4 glass rounded-xl p-4 shadow-2xl shadow-black/40"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-red text-white shadow-lg shadow-brand-red/30">
                    <Star className="h-6 w-6 fill-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">4.9</p>
                    <p className="text-xs text-white/50">Xəstə Reytinqi</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute -top-4 -right-4 glass rounded-xl p-3 shadow-2xl shadow-black/40"
              >
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse shadow-lg shadow-green-500/50" />
                  <span className="text-sm font-medium text-white">Qəbul Edirik</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}
