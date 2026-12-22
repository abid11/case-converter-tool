import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { CaseConverterTool } from '../components/CaseConverterTool';
import { AdSlot } from '../components/AdSlot';
import { BLOG_ARTICLES } from '../data/articles';
import { Link } from '../lib/router';
import { updatePageMeta } from '../lib/seo';

interface HomePageProps {
  textareaRef: React.RefObject<HTMLTextAreaElement | null>;
  onFocusTool: () => void;
}

const REFERENCE_ROWS = [
  { format: 'UPPERCASE', output: 'HELLO, WORLD! THIS IS A SAMPLE.' },
  { format: 'lowercase', output: 'hello, world! this is a sample.' },
  { format: 'Title Case', output: 'Hello, World! This Is a Sample.' },
  { format: 'Sentence case', output: 'Hello, world! This is a sample.' },
  { format: 'camelCase', output: 'helloWorldThisIsASample' },
  { format: 'PascalCase', output: 'HelloWorldThisIsASample' },
  { format: 'snake_case', output: 'hello_world_this_is_a_sample' },
  { format: 'kebab-case', output: 'hello-world-this-is-a-sample' },
  { format: 'aLtErNaTiNg', output: 'hElLo, WoRlD! tHiS iS a SaMpLe.' },
  { format: 'Capitalized', output: 'Hello, World! This Is A Sample.' },
  { format: 'inverse', output: 'hELLO, wORLD! tHIS iS A sAMPLE.' },
];

const FAQ_ITEMS = [
  {
    q: 'Is this text case converter free and private?',
    a: 'Yes. Every conversion runs completely inside your web browser using local JavaScript. None of the text you paste or type is uploaded, logged, or sent to any server.',
  },
  {
    q: 'How does Title Case decide which words stay lowercase?',
    a: 'Our Title Case formatter capitalizes the first word, the last word, any word after a colon or sentence break, and all major nouns, verbs, adjectives, and adverbs. Short articles, coordinating conjunctions, and brief prepositions like "a", "the", "and", "of", and "to" remain lowercase in the middle of a title.',
  },
  {
    q: 'What is the difference between camelCase, PascalCase, snake_case, and kebab-case?',
    a: 'All four strip punctuation and combine words cleanly for code or URLs. camelCase starts lowercase and capitalizes later words (userName). PascalCase capitalizes every word (UserName). snake_case uses underscores (user_name), and kebab-case uses hyphens (user-name).',
  },
  {
    q: 'Can I fix text I accidentally typed with Caps Lock on?',
    a: 'Yes. Click the inverse button to swap every uppercase letter to lowercase and every lowercase letter to uppercase in one step, preserving punctuation and sentence starts. If every letter is uppercase, use Sentence case instead.',
  },
  {
    q: 'What is the difference between Title Case and Capitalized Case?',
    a: 'Title Case follows editorial rules by keeping minor words like "of", "and", and "in" lowercase when they appear inside a heading. Capitalized Case raises the first letter of every single word regardless of word length or part of speech.',
  },
  {
    q: 'Does it work on mobile phones and support large documents?',
    a: 'Yes. The layout adapts to phones, tablets, and desktop screens, and you can convert multi-paragraph articles, export the result as a .txt file, or undo your last conversion with one click.',
  },
];

export function HomePage({ textareaRef, onFocusTool }: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const featuredArticles = BLOG_ARTICLES.slice(0, 3);

  useEffect(() => {
    updatePageMeta({
      title: 'Case Converter — Free Online Text Case Converter',
      description:
        'Free online text case converter. Instantly change text to UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, and more privately in your browser.',
      canonicalPath: '/',
      ogType: 'website',
    });
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pb-10 pt-14 text-center sm:px-6 sm:pt-20 lg:px-8">
        <h1 className="mx-auto max-w-3xl font-display text-[clamp(2.5rem,5.4vw,4.25rem)] font-bold leading-[1.06] tracking-tight text-slate-950">
          Convert any text case in one click.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Switch seamlessly between 11 writing and coding formats with live word, character, and sentence counts. Fast, free, and processed entirely inside your browser.
        </p>
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={onFocusTool}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-blue-700 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 whitespace-nowrap cursor-pointer"
          >
            Start Converting
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Primary Tool Section */}
      <section
        id="converter"
        aria-label="Online text case converter tool"
        className="mx-auto max-w-5xl scroll-mt-24 px-4 pb-12 sm:px-6 lg:px-8"
      >
        <CaseConverterTool textareaRef={textareaRef} />
      </section>

      {/* Ad Placeholder 1 */}
      <div className="mx-auto max-w-5xl px-4 pb-16 sm:px-6 lg:px-8">
        <AdSlot variant="banner" />
      </div>

      {/* How It Works */}
      <section
        aria-labelledby="how-it-works-heading"
        className="border-t border-slate-200 bg-white py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2
              id="how-it-works-heading"
              className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
            >
              How to convert text case
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Clean up accidental Caps Lock, format article headlines, or prepare variable names in three steps.
            </p>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            <div className="border-t border-slate-200 pt-6">
              <p className="font-mono text-xs font-medium text-blue-700 tabular-nums">01.</p>
              <h3 className="mt-2 font-display text-xl font-semibold text-slate-950">
                Paste or type your text
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Enter anything from a single variable name to a full article. Live counts update immediately for words, characters with and without spaces, and sentences.
              </p>
            </div>
            <div className="border-t border-slate-200 pt-6">
              <p className="font-mono text-xs font-medium text-blue-700 tabular-nums">02.</p>
              <h3 className="mt-2 font-display text-xl font-semibold text-slate-950">
                Pick a formatting style
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Select any of the 11 case buttons—including smart Title Case, Sentence case, coding conventions, or inverse case—and undo whenever you want to compare.
              </p>
            </div>
            <div className="border-t border-slate-200 pt-6">
              <p className="font-mono text-xs font-medium text-blue-700 tabular-nums">03.</p>
              <h3 className="mt-2 font-display text-xl font-semibold text-slate-950">
                Copy or download as .txt
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Use Copy (or Ctrl+Shift+C / Cmd+Shift+C) to send the result straight to your clipboard, or save a clean UTF-8 text file to your device.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bento + Reference Table */}
      <section aria-labelledby="features-heading" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="features-heading"
            className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
          >
            Built for writers, editors, and developers
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Thoughtful text parsing handles real-world punctuation, line breaks, and code identifiers cleanly.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 md:col-span-2">
            <h3 className="font-display text-xl font-semibold text-slate-950">
              Clean word parsing for code and URL slugs
            </h3>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600">
              Converting raw phrases into camelCase, PascalCase, snake_case, or kebab-case automatically strips punctuation, merges apostrophes cleanly, splits camelCase boundaries, and processes multi-line lists line by line.
            </p>
            <div className="mt-5 grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs sm:grid-cols-2">
              <div>
                <span className="text-slate-500">Input</span>
                <p className="mt-1 text-slate-900">User&apos;s Profile: Max-Retry (v2)!</p>
              </div>
              <div>
                <span className="text-slate-500">kebab-case</span>
                <p className="mt-1 text-blue-700">users-profile-max-retry-v2</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7">
            <h3 className="font-display text-xl font-semibold text-slate-950">
              100% browser-only privacy
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Every character transformation runs locally in your tab. Draft emails, source code, and private notes never leave your device.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7">
            <h3 className="font-display text-xl font-semibold text-slate-950">
              Editorial Title Case rules
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Major words, first and last words, and words after colons are capitalized while articles, short conjunctions, and brief prepositions stay lowercase.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 md:col-span-2">
            <h3 className="font-display text-xl font-semibold text-slate-950">
              Keyboard friendly with instant undo
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Every button supports full keyboard navigation and clear focus states. Try multiple styles without losing your original wording—the Undo button keeps up to 20 recent steps in memory for your current session.
            </p>
          </div>
        </div>

        {/* All 11 Formats Reference Table */}
        <div className="mt-16 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-6 py-5">
            <h3 className="font-display text-xl font-semibold text-slate-950">
              All 11 case formats at a glance
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Input example: <span className="font-mono text-slate-900">&ldquo;hello, world! this is a sample.&rdquo;</span>
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="px-6 py-3.5">Format</th>
                  <th className="px-6 py-3.5">Converted output</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {REFERENCE_ROWS.map((row) => (
                  <tr key={row.format} className="hover:bg-slate-50/70">
                    <td className="px-6 py-3 font-medium text-slate-900 whitespace-nowrap">
                      {row.format}
                    </td>
                    <td className="px-6 py-3 font-mono text-xs text-slate-700 sm:text-sm">
                      {row.output}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Featured Guides Preview */}
      <section className="border-t border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Guides on text case &amp; writing
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Practical references for headlines, coding conventions, typography, and everyday documents.
              </p>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
            >
              Read all 10 guides
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {featuredArticles.map((article) => (
              <article key={article.slug} className="flex flex-col border-t border-slate-200 pt-6">
                <p className="text-xs text-slate-500">
                  {article.category} · {article.readTime}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-slate-950">
                  <Link
                    to={`/blog/${article.slug}`}
                    className="hover:text-blue-700 transition-colors"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {article.excerpt}
                </p>
                <Link
                  to={`/blog/${article.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:text-blue-800"
                >
                  Read guide
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section aria-labelledby="faq-heading" className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2
            id="faq-heading"
            className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
          >
            Frequently asked questions
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Quick answers about conversion accuracy, coding formats, and privacy.
          </p>
        </div>

        <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
          {FAQ_ITEMS.map((item, idx) => {
            const expanded = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(expanded ? null : idx)}
                  aria-expanded={expanded}
                  aria-controls={`faq-answer-${idx}`}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-slate-950 transition-colors hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                      expanded ? 'rotate-180 text-blue-700' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {expanded && (
                  <div
                    id={`faq-answer-${idx}`}
                    className="pb-5 pr-8 text-sm leading-relaxed text-slate-600 sm:text-base"
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Ad Placeholder */}
        <div className="mt-14">
          <AdSlot variant="banner" />
        </div>
      </section>

      {/* FAQ Schema JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQ_ITEMS.map((item) => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.a,
              },
            })),
          }),
        }}
      />
    </div>
  );
}
