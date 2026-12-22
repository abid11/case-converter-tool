import { useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import { getArticleBySlug } from '../data/articles';
import { Link } from '../lib/router';
import { updatePageMeta } from '../lib/seo';

interface BlogArticlePageProps {
  slug: string;
}

export function BlogArticlePage({ slug }: BlogArticlePageProps) {
  const article = getArticleBySlug(slug);

  useEffect(() => {
    if (article) {
      updatePageMeta({
        title: `${article.title} — Case Converter`,
        description: article.metaDescription,
        canonicalPath: `/blog/${article.slug}`,
        ogType: 'article',
      });
    } else {
      updatePageMeta({
        title: 'Article Not Found — Case Converter',
        description: 'The requested article could not be found. Browse our text case guides or return to the converter.',
        canonicalPath: `/blog/${slug}`,
        ogType: 'website',
      });
    }
  }, [article, slug]);

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold text-slate-950 sm:text-4xl">
          Article not found
        </h1>
        <p className="mt-3 text-base text-slate-600">
          We couldn&apos;t find a guide matching that address.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/blog"
            className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Browse all articles
          </Link>
          <Link
            to="/"
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Go to converter
          </Link>
        </div>
      </div>
    );
  }

  const relatedArticles = article.relatedSlugs
    .map((relatedSlug) => getArticleBySlug(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Link
        to="/blog"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to all guides
      </Link>

      <header className="mt-8 border-b border-slate-200 pb-8">
        <p className="text-xs text-slate-500">
          {article.category} · {article.publishedDate} · {article.readTime}
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          {article.metaDescription}
        </p>
      </header>

      <div className="mt-8 space-y-6 text-base leading-[1.75] text-slate-700">
        {article.intro.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}

        <div className="my-8">
          <AdSlot variant="inline" />
        </div>

        {article.sections.map((section) => (
          <section key={section.heading} className="pt-4">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-4">
              {section.paragraphs.map((paragraph, pIdx) => (
                <p key={pIdx}>{paragraph}</p>
              ))}
            </div>
            {section.example && (
              <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs font-semibold text-slate-500">
                  {section.example.label}
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-slate-500">Before</p>
                    <p className="mt-1 font-mono text-sm text-slate-700">
                      {section.example.before}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">After</p>
                    <p className="mt-1 font-mono text-sm font-medium text-blue-700">
                      {section.example.after}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* CTA Back to Home Tool */}
      <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-7 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-950">
            Try it on your own text
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Convert headlines, drafts, and variable names across 11 formats right in your browser.
          </p>
        </div>
        <Link
          to="/"
          className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 sm:mt-0"
        >
          Open Case Converter
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section aria-labelledby="related-heading" className="mt-14 border-t border-slate-200 pt-10">
          <h2
            id="related-heading"
            className="font-display text-xl font-bold text-slate-950"
          >
            Continue reading
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedArticles.map((related) => (
              <div key={related.slug} className="border-t border-slate-200 pt-4">
                <p className="text-xs text-slate-500">
                  {related.category} · {related.readTime}
                </p>
                <h3 className="mt-1.5 font-display text-base font-semibold leading-snug text-slate-950">
                  <Link
                    to={`/blog/${related.slug}`}
                    className="hover:text-blue-700 transition-colors"
                  >
                    {related.title}
                  </Link>
                </h3>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
