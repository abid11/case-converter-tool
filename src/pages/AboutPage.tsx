import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';
import { updatePageMeta } from '../lib/seo';

export function AboutPage() {
  useEffect(() => {
    updatePageMeta({
      title: 'About — Case Converter',
      description:
        'Learn about Case Converter, a free browser-based text formatting tool built for writers, editors, students, and software developers.',
      canonicalPath: '/about',
      ogType: 'website',
    });
  }, []);

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
        About Case Converter
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-slate-600">
        A straightforward, privacy-first text formatting utility built so you can fix capitalization and convert naming styles in seconds without accounts, popups, or file uploads.
      </p>

      <div className="mt-10 space-y-8 text-base leading-[1.75] text-slate-700">
        <section>
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Why we built it
          </h2>
          <p className="mt-3">
            Everyday writing and coding tasks constantly run into awkward capitalization: an essay pasted from a PDF in all caps, an email typed with Caps Lock switched on, a headline needing proper Title Case, or a plain phrase that needs to become a clean <span className="font-mono text-sm">kebab-case</span> URL slug or <span className="font-mono text-sm">camelCase</span> variable.
          </p>
          <p className="mt-3">
            We wanted one fast, uncluttered workspace that handles every common case format accurately—including proper punctuation stripping for coding styles, smart minor-word rules for Title Case, and instant live word, character, and sentence counts.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Local processing by design
          </h2>
          <p className="mt-3">
            Every transformation happens strictly inside your browser tab using client-side JavaScript. There is no backend server, no database storing your text, and no account registration required. You can safely format private drafts, internal documentation, and source code knowing nothing leaves your device.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Always free to use
          </h2>
          <p className="mt-3">
            Case Converter is free for personal, academic, and commercial use. Alongside the converter, we maintain a growing library of practical writing and coding guides on our{' '}
            <Link to="/blog" className="font-medium text-blue-700 underline underline-offset-4 hover:text-blue-800">
              blog
            </Link>
            . If you spot an edge case or have a suggestion, reach out anytime via our{' '}
            <Link to="/contact" className="font-medium text-blue-700 underline underline-offset-4 hover:text-blue-800">
              contact page
            </Link>
            .
          </p>
        </section>
      </div>

      <div className="mt-12 border-t border-slate-200 pt-8">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
        >
          Go to the converter
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
