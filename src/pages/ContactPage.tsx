import { useEffect, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { Link } from '../lib/router';
import { updatePageMeta } from '../lib/seo';

const CONTACT_EMAIL = 'm.huzaifa1abid@gmail.com';

export function ContactPage() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    updatePageMeta({
      title: 'Contact — Case Converter',
      description:
        'Contact Case Converter by email with questions, feedback, bug reports, or guide suggestions.',
      canonicalPath: '/contact',
      ogType: 'website',
    });
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        const temp = document.createElement('textarea');
        temp.value = CONTACT_EMAIL;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
        Contact
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600">
        Have feedback, spotted a text conversion edge case, or want to suggest a guide topic? Send a direct email anytime.
      </p>

      <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-7 sm:p-9">
        <p className="text-xs font-medium text-slate-500">Direct email</p>
        <p className="mt-2 font-display text-2xl font-semibold text-slate-950 break-all sm:text-3xl">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="hover:text-blue-700 transition-colors"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          No contact form trackers or third-party scripts—clicking below opens your default email app directly.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=Case%20Converter%20Inquiry`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Send Email
          </a>
          <button
            type="button"
            onClick={() => void handleCopyEmail()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-blue-700" aria-hidden="true" />
                Copied email
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Copy address
              </>
            )}
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-6 border-t border-slate-200 pt-8 text-sm text-slate-600 sm:grid-cols-2">
        <div>
          <h2 className="font-semibold text-slate-950">Helpful links</h2>
          <p className="mt-2 leading-relaxed">
            Looking for documentation on how the converter handles Title Case or privacy? Check our{' '}
            <Link to="/blog" className="text-blue-700 underline underline-offset-4 hover:text-blue-800">
              blog guides
            </Link>{' '}
            or{' '}
            <Link to="/privacy" className="text-blue-700 underline underline-offset-4 hover:text-blue-800">
              privacy policy
            </Link>
            .
          </p>
        </div>
        <div>
          <h2 className="font-semibold text-slate-950">Reporting a conversion bug</h2>
          <p className="mt-2 leading-relaxed">
            Include the input text snippet, the button you clicked, and the output you expected—we&apos;ll review and refine the rule.
          </p>
        </div>
      </div>
    </div>
  );
}
