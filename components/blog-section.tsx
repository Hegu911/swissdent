'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import { useClinic } from '@/context/clinic-context';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatDateDisplay } from '@/lib/utils';

export function BlogSection() {
  const { blogPosts } = useClinic();
  const posts = blogPosts.filter((p) => p.published).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  ).slice(0, 3);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  if (posts.length === 0) return null;

  return (
    <section id="blog" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-luxury-800 to-black pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center mb-16"
        >
          <span className="mb-4 inline-block rounded-full border border-brand-red/20 bg-brand-red/10 px-4 py-1.5 text-xs font-medium text-brand-red tracking-wider uppercase">
            Bloq
          </span>
          <h2 className="text-4xl font-heading font-bold tracking-tight sm:text-5xl text-white">
            Bloqdan Son{' '}
            <span className="text-gradient">Məqalələr</span>
          </h2>
          <p className="mt-4 text-white/50 font-light">
            Diş sağlamlığınız üçün məsləhətlər və tövsiyələr
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link href={`/blog/${post.slug}`}>
                <Card className="group glass-card hover:shadow-2xl hover:shadow-brand-red/5 transition-all duration-500 hover:-translate-y-1 overflow-hidden border-white/5 h-full">
                  <div className="h-1 bg-gradient-to-r from-brand-red to-red-600" />
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 text-xs text-white/30 mb-3">
                      <Calendar className="h-3 w-3" />
                      {formatDateDisplay(post.createdAt)}
                    </div>
                    <h3 className="font-heading font-semibold text-white mb-2 group-hover:text-brand-red transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-white/50 font-light line-clamp-3 mb-4">
                      {post.excerpt}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {post.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 rounded-md bg-white/5 text-white/40 text-[10px] uppercase tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs text-brand-red group-hover:gap-2 transition-all inline-flex items-center gap-1">
                      Oxu <ArrowRight className="h-3 w-3" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <Button variant="outline" className="border-white/10 text-white hover:bg-white/10 hover:text-white" asChild>
            <Link href="/blog">
              Bütün Məqalələr
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
