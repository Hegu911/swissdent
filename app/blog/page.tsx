'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calendar, Search, ArrowRight } from 'lucide-react';
import { useClinic } from '@/context/clinic-context';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { formatDateDisplay } from '@/lib/utils';

export default function BlogPage() {
  const { blogPosts } = useClinic();
  const [search, setSearch] = useState('');
  const [tagFilter, setTagFilter] = useState('');

  const posts = blogPosts
    .filter((p) => p.published)
    .filter((p) => !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => !tagFilter || p.tags.includes(tagFilter))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const allTags = [...new Set(blogPosts.filter((p) => p.published).flatMap((p) => p.tags))];

  return (
    <div className="min-h-screen pt-24 pb-20 bg-gradient-to-b from-black via-luxury-900 to-black">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="mb-4 inline-block rounded-full border border-brand-red/20 bg-brand-red/10 px-4 py-1.5 text-xs font-medium text-brand-red tracking-wider uppercase">
            Bloq
          </span>
          <h1 className="text-4xl font-heading font-bold tracking-tight sm:text-5xl text-white">
            Son{' '}
            <span className="text-gradient">Məqalələr</span>
          </h1>
          <p className="mt-4 text-white/50 font-light">
            Diş sağlamlığı üçün faydalı məsləhətlər
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
            <Input
              placeholder="Məqalə axtar..."
              className="pl-9 bg-white/5 border-white/10 text-white placeholder:text-white/30"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setTagFilter('')}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                !tagFilter ? 'border-brand-red bg-brand-red/10 text-brand-red' : 'border-white/10 hover:border-brand-red/40 text-white/70'
              }`}
            >
              Hamısı
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setTagFilter(tag === tagFilter ? '' : tag)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                  tagFilter === tag ? 'border-brand-red bg-brand-red/10 text-brand-red' : 'border-white/10 hover:border-brand-red/40 text-white/70'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>

        {posts.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-white/30">Məqalə tapılmadı</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <Link key={post.id} href={`/blog/${post.slug}`}>
                <Card className="group glass-card border-white/5 overflow-hidden hover:shadow-2xl hover:shadow-brand-red/5 transition-all duration-500 hover:-translate-y-1 cursor-pointer h-full">
                  {post.imageUrl ? (
                    <div className="h-48 overflow-hidden">
                      <img src={post.imageUrl} alt={post.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                  ) : (
                    <div className="flex h-48 items-center justify-center bg-luxury-800">
                      <span className="text-5xl opacity-20">🦷</span>
                    </div>
                  )}
                  <CardContent className="p-5">
                    <div className="mb-2 flex items-center gap-2 text-xs text-white/30">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDateDisplay(post.createdAt)}
                    </div>
                    <h3 className="font-heading font-semibold text-white mb-2 group-hover:text-brand-red transition-colors line-clamp-2">{post.title}</h3>
                    <p className="text-sm text-white/50 font-light line-clamp-3">{post.excerpt}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-white/40">#{tag}</span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
