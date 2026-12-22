import { useEffect } from 'react';
import { Link } from '../lib/router';
import { updatePageMeta } from '../lib/seo';

export function PrivacyPage() {
  useEffect(() => {
    updatePageMeta({
      title: 'Privacy Policy — Case Converter',
      description:
        'Read how Case Converter protects your privacy: zero text leaves your browser, cookie consent details, localStorage usage, and future advertising disclosures.',
      canonicalPath: '/privacy',
      ogType: 'website',
    });
  }, []);

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
        Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-slate-500">Last updated: December 22, 2026</p>

      <div className="mt-10 space-y-8 text-base leading-[1.75] text-slate-700">
        <section>
          <h2 className="font-display text-2xl font-bold text-slate-950">
            No text leaves your browser
          </h2>
          <p className="mt-3">
            Case Converter is a client-side web application. All text case conversions, word counts, character counts, sentence counts, clipboard copies, and <span className="font-mono text-sm">.txt</span> file downloads are executed strictly inside your web browser using local JavaScript.
          </p>
          <p className="mt-3">
            We do not transmit, store, log, sell, or inspect any text you enter or paste into the converter. There is no user account system and no backend database attached to this tool.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Cookies and local storage
          </h2>
          <p className="mt-3">
            We use browser <span className="font-mono text-sm">localStorage</span> solely to remember your choice from the cookie consent banner (<span className="font-mono text-sm">accepted</span> or <span className="font-mono text-sm">declined</span>) so you are not prompted again on every visit. You can clear this preference at any time by clearing your browser site data.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Future advertising &amp; Google AdSense preparation
          </h2>
          <p className="mt-3">
            This website includes clearly marked placeholder areas labeled &ldquo;Advertisement&rdquo; in preparation for potential future support through Google AdSense. At this time, no live Google AdSense script or advertising publisher ID is active on this site.
          </p>
          <p className="mt-3">
            If Google AdSense is enabled in the future, Google and its third-party advertising vendors may use cookies to serve ads based on your prior visits to this site or other websites on the internet. Where required, ads will respect your cookie consent choice, and you may opt out of personalized advertising through Google&apos;s Ads Settings or by visiting{' '}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-700 underline underline-offset-4 hover:text-blue-800"
            >
              aboutads.info/choices
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-slate-950">
            External links and email contact
          </h2>
          <p className="mt-3">
            Our articles and policy pages may link to external reference sites, and our{' '}
            <Link to="/contact" className="font-medium text-blue-700 underline underline-offset-4 hover:text-blue-800">
              contact page
            </Link>{' '}
            opens your default email client using a standard <span className="font-mono text-sm">mailto:</span> link. If you choose to email us, we use your email address solely to respond to your inquiry.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Questions about this policy
          </h2>
          <p className="mt-3">
            If you have any questions about privacy, data handling, or cookies on Case Converter, please email us at{' '}
            <a
              href="mailto:m.huzaifa1abid@gmail.com"
              className="font-medium text-blue-700 underline underline-offset-4 hover:text-blue-800"
            >
              m.huzaifa1abid@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
