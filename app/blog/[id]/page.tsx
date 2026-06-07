'use client';

import Link from 'next/link';
import { ArrowLeft, Calendar, User, Tag } from 'lucide-react';
import { useClinic } from '@/context/clinic-context';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { notFound, useParams } from 'next/navigation';
import { formatDateDisplay } from '@/lib/utils';

export default function BlogPostPage() {
  const params = useParams();
  const { blogPosts } = useClinic();
  const slug = params.id as string;
  const post = blogPosts.find((p) => p.slug === slug && p.published);

  if (!post) notFound();

  const related = blogPosts
    .filter((p) => p.id !== post.id && p.published && p.tags.some((t) => post.tags.includes(t)))
    .slice(0, 3);

  return (
    <div className="min-h-screen pt-24 pb-20 bg-gradient-to-b from-black via-luxury-900 to-black">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-white/40 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Bloqa qayıt
        </Link>

        {post.imageUrl && (
          <div className="mb-8 overflow-hidden rounded-2xl border border-white/5">
            <img src={post.imageUrl} alt={post.title} className="w-full h-64 sm:h-80 object-cover" />
          </div>
        )}

        <h1 className="text-3xl sm:text-4xl font-heading font-bold tracking-tight text-white mb-4">
          {post.title}
        </h1>

        <div className="mb-8 flex flex-wrap items-center gap-4 text-sm text-white/40">
          <span className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-brand-red" />
            {formatDateDisplay(post.createdAt)}
          </span>
          <span className="flex items-center gap-1.5">
            <User className="h-4 w-4 text-brand-red" />
            {post.author}
          </span>
          <div className="flex items-center gap-1.5">
            <Tag className="h-4 w-4 text-brand-red" />
            <div className="flex gap-1.5">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-[10px] bg-white/5 text-white/60 border-0">#{tag}</Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="text-white/70 font-light leading-relaxed space-y-4">
          {post.content.split('\n').map((line, i) => {
            if (!line.trim()) return <br key={i} />;
            if (line.startsWith('• ')) return <li key={i} className="text-white/50 ml-4">{line.slice(2)}</li>;
            if (line.match(/^\d+\./)) return <li key={i} className="text-white/50 ml-4">{line}</li>;
            return <p key={i} className="text-white/70 leading-relaxed">{line}</p>;
          })}
        </div>

        <div className="mt-10 pt-6">
          <Button className="bg-brand-red hover:bg-red-600 text-white shadow-lg shadow-brand-red/25" asChild>
            <Link href="/qeydiyyat">Pulsuz konsultasiya üçün müraciət edin</Link>
          </Button>
        </div>
      </article>

      {related.length > 0 && (
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 mt-16">
          <h2 className="text-xl font-heading font-bold text-white mb-6">Oxşar məqalələr</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {related.map((r) => (
              <Link key={r.id} href={`/blog/${r.slug}`}>
                <div className="glass-card p-5 hover:shadow-xl hover:shadow-brand-red/5 transition-all hover:-translate-y-0.5 cursor-pointer border border-white/5">
                  <p className="text-xs text-white/30 mb-1">#{r.tags[0]}</p>
                  <h3 className="font-heading font-semibold text-sm text-white line-clamp-2">{r.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
