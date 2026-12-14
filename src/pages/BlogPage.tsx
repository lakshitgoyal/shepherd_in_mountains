import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blog';
import { getTourBySlug } from '../data/tours';
import { useSeo } from '../hooks/useSeo';
import { SmartImage } from '../components/SmartImage';

interface BlogPageProps {
  onOpenBooking: (defaultTour?: string) => void;
}

export function BlogIndexPage() {
  useSeo({
    title: 'Himalayan Travel Journal & Planning Guides | Shepherd in Mountains Blog',
    description:
      'Read practical travel guides on Ladakh tour packages, Spiti Valley road trips, Himalayan treks for beginners, Dharamshala tea garden walks, and Himachal camping.',
    canonicalPath: '/blog',
    keywords:
      'Ladakh travel guide, Spiti valley trip tips, Himalayan treks for beginners, Dharamshala tea garden tour, camping trips Himachal',
  });

  return (
    <div className="bg-white">
      <section className="bg-forest-900 text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-medium text-summit-400">
              Shepherd in Mountains Travel Journal
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              Field Guides for the High Himalayas
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Practical route comparisons, acclimatization tips, packing advice, and seasonal road
              insights written by our expedition leads in Manali and Kashmir.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {BLOG_ARTICLES.map((post) => (
            <article
              key={post.slug}
              className="group rounded-2xl overflow-hidden border border-forest-900/12 bg-white flex flex-col justify-between hover:border-forest-900/30 transition-colors"
            >
              <div>
                <Link
                  to={`/blog/${post.slug}`}
                  className="block aspect-[4/3] overflow-hidden bg-forest-900"
                >
                  <SmartImage
                    src={post.image}
                    alt={post.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="p-6 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-forest-900/60">
                    <span>{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h2 className="font-display text-xl font-bold text-forest-900 leading-snug">
                    <Link
                      to={`/blog/${post.slug}`}
                      className="hover:text-summit-600 transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-sm text-forest-900/72 leading-relaxed">{post.excerpt}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-forest-900/8 flex items-center justify-between text-xs">
                <span className="text-forest-900/60">{post.author}</span>
                <Link
                  to={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-summit-600 hover:text-summit-700 whitespace-nowrap"
                >
                  Read Guide
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export function BlogDetailPage({ onOpenBooking }: BlogPageProps) {
  const { slug } = useParams();
  const article = BLOG_ARTICLES.find((a) => a.slug === slug) || BLOG_ARTICLES[0];
  const relatedTour = getTourBySlug(article.relatedTourSlug);

  useSeo({
    title: `${article.title} | Shepherd in Mountains`,
    description: article.excerpt,
    canonicalPath: `/blog/${article.slug}`,
    image: article.image,
    keywords: article.targetKeyword,
  });

  return (
    <article className="bg-white py-12 lg:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-4">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-forest-900/70 hover:text-forest-900"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Travel Journal
          </Link>

          <div className="flex flex-wrap items-center gap-x-2 text-xs sm:text-sm text-forest-900/60">
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold text-forest-900 leading-tight">
            {article.title}
          </h1>

          <p className="text-sm font-medium text-forest-900/70">By {article.author}</p>
        </div>

        <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-forest-900">
          <SmartImage
            src={article.image}
            alt={article.imageAlt}
            priority
            className="w-full h-full object-cover"
          />
        </div>

        <p className="text-lg text-forest-900/85 leading-relaxed font-medium">{article.excerpt}</p>

        <div className="space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-forest-900">{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p} className="text-base text-forest-900/78 leading-relaxed">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        {relatedTour && (
          <div className="p-6 sm:p-8 rounded-2xl bg-forest-50 border border-forest-900/12 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-summit-600">Recommended Experience</p>
              <h3 className="font-display text-xl font-bold text-forest-900">
                {relatedTour.title}
              </h3>
              <p className="text-sm text-forest-900/72">
                {relatedTour.duration} · Starting {relatedTour.priceDemo} / {relatedTour.priceUnit}{' '}
                (Demo)
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                to={`/${relatedTour.slug}`}
                className="px-4 py-2.5 text-sm font-semibold text-forest-900 border border-forest-900/20 hover:border-forest-900 rounded-lg whitespace-nowrap"
              >
                View Tour
              </Link>
              <button
                type="button"
                onClick={() => onOpenBooking(relatedTour.title)}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-summit-600 hover:bg-summit-700 rounded-lg whitespace-nowrap cursor-pointer"
              >
                Enquire
              </button>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
