export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  example?: {
    label: string;
    before: string;
    after: string;
  };
}

export interface BlogArticle {
  slug: string;
  title: string;
  metaDescription: string;
  category: 'Style Guides' | 'Coding Cases' | 'Productivity' | 'Typography';
  publishedDate: string;
  readTime: string;
  excerpt: string;
  intro: string[];
  sections: ArticleSection[];
  relatedSlugs: string[];
}

export const BLOG_CATEGORIES = [
  'All',
  'Style Guides',
  'Coding Cases',
  'Productivity',
  'Typography',
] as const;

export type BlogCategoryFilter = (typeof BLOG_CATEGORIES)[number];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'title-case-rules-guide',
    title: 'Title Case Rules: What to Capitalize and What to Leave Lowercase',
    metaDescription:
      'Learn standard English title case rules across AP, Chicago, and MLA styles so your headlines, articles, and book titles always look polished.',
    category: 'Style Guides',
    publishedDate: 'December 20, 2026',
    readTime: '6 min read',
    excerpt:
      'Stop second-guessing whether to capitalize "of", "the", or "with" in headlines. Here is a practical breakdown of the rules writers actually use.',
    intro: [
      'Title case looks effortless until you stare at a seven-word headline wondering whether "with," "from," or "into" deserves a capital letter. Even experienced editors disagree on edge cases because major style guides follow slightly different rules.',
      'The good news is that every widely respected guide—Associated Press (AP), Chicago Manual of Style (CMOS), and MLA—agrees on roughly 85% of capitalization choices. Once you understand those shared rules, formatting any headline takes seconds.',
    ],
    sections: [
      {
        heading: 'Words That Are Always Capitalized',
        paragraphs: [
          'Always capitalize the first word and the last word of a title, regardless of part of speech. If a headline ends with a preposition or article like "to" or "in" (for example, "What to Look Forward To"), that final word gets a capital letter.',
          'All major words are capitalized as well: nouns, pronouns, verbs, adjectives, adverbs, and subordinating conjunctions such as "because," "although," and "unless." Short verbs like "Is," "Be," "Are," and "Was" are often mistakenly left lowercase, yet they carry grammatical weight and should always be capitalized.',
        ],
        example: {
          label: 'Common Verb Mistake',
          before: 'why clean code is worth the effort',
          after: 'Why Clean Code Is Worth the Effort',
        },
      },
      {
        heading: 'Minor Words That Stay Lowercase',
        paragraphs: [
          'When they appear in the middle of a title, keep articles lowercase: "a," "an," and "the." Coordinating conjunctions—"and," "but," "for," "nor," "or," "so," and "yet"—also stay lowercase in almost every English style guide.',
          'Short prepositions are where guides diverge slightly. AP style capitalizes prepositions with four or more letters (like "With," "From," and "Over"), while Chicago keeps all prepositions lowercase regardless of length unless they are stressed or part of a phrasal verb. Pick one convention and apply it consistently across your entire site.',
        ],
      },
      {
        heading: 'Handling Colons, Hyphens, and Subtitles',
        paragraphs: [
          'Always capitalize the first word immediately following a colon or em dash when it starts a subtitle. For example, "Text Formatting: A Practical Guide for Writers" capitalizes "A" even though it is an article.',
          'With hyphenated compounds, capitalize both parts when they carry equal weight ("Long-Term Goals"), and lowercase internal minor words ("Step-by-Step Guide"). When you need to convert dozens of headlines quickly, paste them into our online converter and run Title Case to handle minor words and colons automatically.',
        ],
      },
    ],
    relatedSlugs: [
      'sentence-case-vs-title-case',
      'title-case-for-seo-headlines',
      'choosing-case-for-emails-and-documents',
    ],
  },
  {
    slug: 'sentence-case-vs-title-case',
    title: 'Sentence Case vs. Title Case: When to Use Each Style',
    metaDescription:
      'Compare sentence case and title case for websites, documentation, UI buttons, and articles. Learn how each style affects readability and tone.',
    category: 'Style Guides',
    publishedDate: 'December 18, 2026',
    readTime: '5 min read',
    excerpt:
      'Modern product interfaces lean toward sentence case, while traditional publishing prefers title case. Here is how to choose the right one for your audience.',
    intro: [
      'Choosing between sentence case and title case is more than a cosmetic preference. Capitalization shapes how fast readers scan your page, whether your brand sounds formal or conversational, and how clearly proper nouns stand out inside a heading.',
      'Across the web today, publications like The New York Times still favor title case, whereas major software companies, government digital services, and editorial platforms increasingly standardize on sentence case.',
    ],
    sections: [
      {
        heading: 'Why Readers Scan Sentence Case Faster',
        paragraphs: [
          'In sentence case, only the first word and proper nouns receive a capital letter. Because our brains read the vast majority of daily prose in sentence form, word shapes remain familiar and predictable. Eye-tracking studies consistently show that sentence case feels calmer and easier to parse on dense interfaces, menus, and help centers.',
          'It also eliminates debate over prepositions and conjunctions. Writers spend zero time checking whether "through" should be capitalized, and brand or product names like "PostgreSQL" or "London" stand out clearly instead of blending into capitalized common nouns.',
        ],
        example: {
          label: 'Interface Heading Comparison',
          before: 'How To Connect Your Google Workspace Account',
          after: 'How to connect your Google Workspace account',
        },
      },
      {
        heading: 'Where Title Case Still Shines',
        paragraphs: [
          'Title case brings formality, structure, and visual balance to standalone titles: book covers, keynote slides, academic paper titles, legal documents, and editorial blog headlines. The alternating capital letters create a deliberate horizontal anchor that separates a title from body text underneath it.',
          'If your website publishes long-form journalism, marketing landing pages, or formal reports, title case reinforces authority. Just keep headlines concise—anything longer than ten words starts looking cluttered when nearly every word starts with a capital letter.',
        ],
      },
      {
        heading: 'A Simple Rule for Teams',
        paragraphs: [
          'Use one rule per content type and document it clearly: Title Case for page titles and marketing hero headlines, Sentence case for subheadings, form labels, FAQ questions, buttons, and tooltips. Whenever you switch an existing draft from one style to the other, you can convert whole paragraphs in one click instead of retyping.',
        ],
      },
    ],
    relatedSlugs: [
      'title-case-rules-guide',
      'title-case-for-seo-headlines',
      'uppercase-in-design-typography',
    ],
  },
  {
    slug: 'camelcase-vs-pascalcase',
    title: 'camelCase vs. PascalCase: Naming Conventions Explained',
    metaDescription:
      'Understand the exact difference between camelCase and PascalCase in JavaScript, TypeScript, Java, and C#, including how to handle acronyms cleanly.',
    category: 'Coding Cases',
    publishedDate: 'December 15, 2026',
    readTime: '5 min read',
    excerpt:
      'Both styles remove spaces and capitalize word boundaries, yet mixing them up can break conventions or confuse teammates reading your code.',
    intro: [
      'In programming languages where identifiers cannot contain spaces, joining words clearly is essential for readable software. Two of the most widely adopted conventions are camelCase and PascalCase—and the only difference between them is the very first letter.',
      'That single letter carries strong semantic meaning across JavaScript, TypeScript, Java, C#, Swift, and Go. When teams follow the convention strictly, you can tell whether a symbol is a variable, a function, or a class at a single glance.',
    ],
    sections: [
      {
        heading: 'How camelCase Works',
        paragraphs: [
          'camelCase (sometimes called lowerCamelCase) starts with a lowercase letter and capitalizes the first letter of every subsequent word, resembling the humps of a camel. Examples include firstName, calculateTotalPrice, and isUserVerified.',
          'In JavaScript, TypeScript, Java, and Swift, camelCase is the standard for local variables, object properties, function names, and class methods. It keeps everyday statements compact and signals that the identifier holds a value or action rather than a blueprint.',
        ],
        example: {
          label: 'Plain Phrase to camelCase',
          before: 'Max retry attempts (per user)!',
          after: 'maxRetryAttemptsPerUser',
        },
      },
      {
        heading: 'How PascalCase Works',
        paragraphs: [
          'PascalCase (also known as UpperCamelCase) capitalizes the first letter of every word, including the very first one: UserProfile, PaymentGateway, OrderSummaryCard. It gets its name from the Pascal programming language, which popularized the style.',
          'Developers reserve PascalCase for classes, constructors, React components, TypeScript interfaces, type aliases, and C# public methods or namespaces. When you see <NavigationHeader /> in JSX, the leading capital letter immediately tells both you and the compiler that it is a custom component rather than a built-in HTML tag.',
        ],
      },
      {
        heading: 'Handling Acronyms and Punctuation',
        paragraphs: [
          'Modern style guides recommend treating acronyms like regular words to prevent unreadable clusters of uppercase letters. Write parseHttpResponse and XmlParser instead of parseHTTPResponse or XMLParser. Also avoid leaving stray hyphens or punctuation inside raw text when generating variable names—our converter automatically strips punctuation and splits word boundaries cleanly for both camelCase and PascalCase.',
        ],
      },
    ],
    relatedSlugs: [
      'snake-case-vs-kebab-case',
      'text-case-for-code-variables',
      'how-to-fix-caps-lock-text',
    ],
  },
  {
    slug: 'snake-case-vs-kebab-case',
    title: 'snake_case vs. kebab-case: Best Practices for URLs and Code',
    metaDescription:
      'Learn when to use snake_case versus kebab-case in Python, SQL databases, URL slugs, CSS classes, and REST APIs for better readability and SEO.',
    category: 'Coding Cases',
    publishedDate: 'December 12, 2026',
    readTime: '5 min read',
    excerpt:
      'Underscores and hyphens both keep words lowercase and separated—yet search engines, databases, and languages treat them very differently.',
    intro: [
      'When you want completely lowercase identifiers separated by a visible character, the choice usually comes down to snake_case (underscores) or kebab-case (hyphens). Both are easier to scan in long strings than run-together lowercase words, but picking the wrong one for the medium can hurt SEO or cause syntax errors.',
      'Understanding how parsers and search engines interpret underscores versus hyphens makes the decision straightforward every time.',
    ],
    sections: [
      {
        heading: 'Why kebab-case Wins for URLs and CSS',
        paragraphs: [
          'kebab-case joins lowercase words with hyphens, like text-case-converter or primary-button-hover. Search engines such as Google treat hyphens as clear word separators inside URLs, making /blog/snake-case-vs-kebab-case far easier for crawlers and humans to read than underscores.',
          'CSS custom properties, class names, HTML data attributes, and modern package names also rely on kebab-case. However, most programming languages—including Python, JavaScript, and SQL—cannot use hyphens in variable names because the hyphen is interpreted as the subtraction operator.',
        ],
        example: {
          label: 'Article Title to URL Slug',
          before: 'Snake Case vs. Kebab Case: A Guide!',
          after: 'snake-case-vs-kebab-case-a-guide',
        },
      },
      {
        heading: 'Where snake_case Is the Standard',
        paragraphs: [
          'snake_case uses underscores between lowercase words, such as user_account_id or created_at_timestamp. Because underscores are valid identifier characters in virtually every programming language and database engine, snake_case thrives in Python (PEP 8), Ruby, Rust, PostgreSQL, MySQL, and JSON API payloads.',
          'Another big advantage of snake_case is double-click selection: in most code editors and terminals, double-clicking user_account_id highlights the entire identifier as a single token, whereas double-clicking a kebab-case string selects only the single word under your cursor.',
        ],
      },
      {
        heading: 'Consistency Matters Most',
        paragraphs: [
          'Never mix snake_case and kebab-case inside the same API response or folder structure. Convert URL slugs and CSS classes with kebab-case, keep database columns and Python variables in snake_case, and automate the transformation by running your raw labels through our browser-based converter before pasting them into your project.',
        ],
      },
    ],
    relatedSlugs: [
      'camelcase-vs-pascalcase',
      'text-case-for-code-variables',
      'title-case-for-seo-headlines',
    ],
  },
  {
    slug: 'uppercase-in-design-typography',
    title: 'Using Uppercase in Design Without Hurting Readability',
    metaDescription:
      'Practical typography rules for using ALL CAPS effectively in buttons, navigation, and badges while preserving legibility and accessibility.',
    category: 'Typography',
    publishedDate: 'December 10, 2026',
    readTime: '4 min read',
    excerpt:
      'All-caps text adds structure in tiny doses and feels like shouting in paragraphs. Learn the tracking, length, and accessibility rules designers follow.',
    intro: [
      'Uppercase lettering has a striking visual geometry. Every glyph shares the same flat cap height and baseline, creating a crisp rectangular block that stands out cleanly against curved lowercase prose. Used carefully, it can give a layout polish and authority.',
      'Used recklessly—across multi-line headings, long buttons, or entire announcements—uppercase slows down reading speed, triggers a harsh emotional tone, and fails accessibility expectations for dyslexic readers.',
    ],
    sections: [
      {
        heading: 'Why Paragraphs in All Caps Are Hard to Read',
        paragraphs: [
          'Fluent readers do not examine every individual letter one by one; they recognize familiar word silhouettes shaped by ascenders (like b, d, h) and descenders (like g, p, y). When you transform a sentence into UPPERCASE, every word flattens into an identical rectangle.',
          'Without those shape cues, reading speed drops measurably and eye fatigue sets in faster. That is why legal disclaimers, error messages, and long body sections should stay in normal sentence case even when you want to draw attention to them.',
        ],
      },
      {
        heading: 'Three Rules for Clean Uppercase Labels',
        paragraphs: [
          'First, keep uppercase strictly short—one to three words maximum, such as acronyms, table column codes, or compact UI labels. Second, always add a little extra letter spacing (tracking between 0.04em and 0.08em) because uppercase glyphs sit closer visually than lowercase pairs.',
          'Third, pair uppercase text with a slightly smaller font size and balanced weight so it does not overwhelm adjacent primary headlines. If you inherited a block of uppercase copy from a PDF or spreadsheet, converting it back to Sentence case or Title Case immediately restores natural readability.',
        ],
        example: {
          label: 'Fixing Shouting Copy',
          before: 'PLEASE SUBMIT YOUR UPDATED CONTACT DETAILS BEFORE FRIDAY.',
          after: 'Please submit your updated contact details before Friday.',
        },
      },
    ],
    relatedSlugs: [
      'sentence-case-vs-title-case',
      'how-to-fix-caps-lock-text',
      'choosing-case-for-emails-and-documents',
    ],
  },
  {
    slug: 'how-to-fix-caps-lock-text',
    title: 'How to Fix Accidental Caps Lock Text in Seconds',
    metaDescription:
      'Accidentally typed a whole email or essay with Caps Lock on? Learn how to invert case or restore Sentence case instantly without retyping.',
    category: 'Productivity',
    publishedDate: 'December 8, 2026',
    readTime: '4 min read',
    excerpt:
      'Nothing stalls momentum like looking up at the screen and realizing three paragraphs are stuck in inverted case. Here is the fastest way to rescue them.',
    intro: [
      'We have all done it: you tap the Caps Lock key by mistake while reaching for Tab or A, keep typing at full speed without glancing at the screen, and end up with a paragraph that reads "tHE QUICK BROWN FOX jUMPED OVER THE LAZY DOG."',
      'Before you reach for the Backspace key and retype the whole section, remember that every piece of accidental Caps Lock text is completely reversible in one click.',
    ],
    sections: [
      {
        heading: 'When to Use Inverse Case',
        paragraphs: [
          'If you typed with Caps Lock on while still holding Shift at the start of sentences and proper nouns, your entire paragraph is exact opposites: uppercase letters are lowercase, and lowercase letters are uppercase. Running the inverse (swap case) button flips every character back simultaneously.',
          'Inverse case preserves your exact punctuation, spacing, brand names like "iPhone" or "McDonald’s," and sentence starts—something a plain lowercase conversion cannot do.',
        ],
        example: {
          label: 'Restoring Inverted Caps Lock Text',
          before: 'hELLO tEAM, pLEASE REVIEW THE q4 rEPORT BY tUESDAY.',
          after: 'Hello Team, Please review the Q4 Report by Tuesday.',
        },
      },
      {
        heading: 'When to Use Sentence Case Instead',
        paragraphs: [
          'If the whole passage is purely uppercase (for example, pasted from a legacy database, terminal output, or PDF form), inverse case would turn everything lowercase. In that situation, click Sentence case instead: it lowers every character and neatly capitalizes the start of each sentence plus the pronoun "I".',
          'After converting, copy the result with the Copy button and paste it straight back into your email, document, or slide deck. Because everything runs locally in your browser, you can safely fix confidential work drafts without sending text over the internet.',
        ],
      },
      {
        heading: 'Preventing Future Caps Lock Slips',
        paragraphs: [
          'If accidental Caps Lock happens frequently, most operating systems let you remap the key in keyboard settings to Escape, Control, or disable it altogether. You can also turn on toggle-key sound alerts in accessibility preferences so your computer plays a subtle tone whenever Caps Lock turns on.',
        ],
      },
    ],
    relatedSlugs: [
      'choosing-case-for-emails-and-documents',
      'uppercase-in-design-typography',
      'what-is-alternating-case',
    ],
  },
  {
    slug: 'text-case-for-code-variables',
    title: 'Choosing the Right Text Case for Code Variables Across Languages',
    metaDescription:
      'A quick cross-language reference for naming conventions in JavaScript, TypeScript, Python, SQL, Go, CSS, and environment variables.',
    category: 'Coding Cases',
    publishedDate: 'December 5, 2026',
    readTime: '6 min read',
    excerpt:
      'Switching between Python, TypeScript, SQL, and CSS in the same week? Keep every language’s standard naming convention straight with this reference.',
    intro: [
      'Full-stack developers routinely jump across three or four languages in a single afternoon: a PostgreSQL migration, a Python service, a TypeScript API client, and a CSS stylesheet. Each ecosystem developed its own capitalization standard for variables, constants, types, and files.',
      'Sticking to each language’s native convention keeps code reviews focused on logic instead of formatting nitpicks, and helps autocomplete and linters work smoothly.',
    ],
    sections: [
      {
        heading: 'JavaScript and TypeScript',
        paragraphs: [
          'Use camelCase for variables, functions, parameters, and object properties. Reserve PascalCase for classes, React components, TypeScript interfaces, and type aliases. Global immutable constants such as configuration keys commonly use SCREAMING_SNAKE_CASE (for example, MAX_UPLOAD_SIZE_MB).',
          'For file names, many teams use kebab-case (user-profile.ts) to prevent case-sensitivity bugs between macOS and Linux servers, while React component files frequently match the exported PascalCase component name.',
        ],
      },
      {
        heading: 'Python and SQL',
        paragraphs: [
          'Python’s official PEP 8 style guide standardizes on snake_case for functions, methods, variables, and module names. Classes use PascalCase (CapWords), and module-level constants use UPPER_SNAKE_CASE.',
          'Relational databases like PostgreSQL and MySQL also strongly favor snake_case for table and column names (order_items, billing_address). Lowercase unquoted identifiers avoid mandatory double-quote escaping in SQL queries.',
        ],
      },
      {
        heading: 'HTML, CSS, and URLs',
        paragraphs: [
          'Web markup and styling languages prefer kebab-case: CSS classes (.hero-banner), CSS custom properties (--brand-primary), HTML data attributes (data-active-tab), and REST URL slugs (/api/v2/case-formats). Converting human-readable labels to kebab-case or snake_case directly in our converter avoids typos and stray punctuation.',
        ],
      },
    ],
    relatedSlugs: [
      'camelcase-vs-pascalcase',
      'snake-case-vs-kebab-case',
      'title-case-for-seo-headlines',
    ],
  },
  {
    slug: 'title-case-for-seo-headlines',
    title: 'Does Title Case Improve SEO Titles and Click-Through Rates?',
    metaDescription:
      'Explore how title case and sentence case perform in search engine result pages, what actually moves CTR, and how to write clearer SEO titles.',
    category: 'Style Guides',
    publishedDate: 'December 2, 2026',
    readTime: '5 min read',
    excerpt:
      'Google ranks both title case and sentence case equally—so the real question is which format earns more human clicks on a crowded search page.',
    intro: [
      'Does capitalizing every main word in your HTML <title> tag boost search rankings? Directly, no. Search engines normalize text during indexing, so "free online text case converter" and "Free Online Text Case Converter" carry the exact same keyword relevance.',
      'Indirectly, however, capitalization influences how trustworthy and clickable your snippet looks next to nine competing results. Clarity and visual polish matter enormously to real readers scanning fast.',
    ],
    sections: [
      {
        heading: 'Title Case in Search Results',
        paragraphs: [
          'On desktop and mobile search pages, title case gives blue clickable links an unmistakable magazine-headline look. It separates major topic words immediately, which helps searchers scanning for specific tools, guides, or product names verify that your page matches their intent.',
          'Avoid stuffing ALL CAPS into your SEO title for attention—aside from standard acronyms like SEO, CSS, or PDF, Google may rewrite aggressively capitalized titles automatically, and users often associate shouting headlines with spam.',
        ],
      },
      {
        heading: 'When Sentence Case Feels More Authentic',
        paragraphs: [
          'For Q&A articles, personal essays, developer documentation, and support pages, sentence case often reads more naturally and directly mirrors the exact query someone typed into the search bar. It can also feel less promotional in technical niches where readers distrust hype.',
          'Whichever style you choose, pair it with concise length (around 50–60 characters so it does not truncate awkwardly) and matching URL slugs in kebab-case. You can test both styles side by side right in our Case Converter tool.',
        ],
      },
    ],
    relatedSlugs: [
      'title-case-rules-guide',
      'sentence-case-vs-title-case',
      'snake-case-vs-kebab-case',
    ],
  },
  {
    slug: 'what-is-alternating-case',
    title: 'What Is Alternating Case and Where Is It Used Online?',
    metaDescription:
      'Discover the history of alternating case (aLtErNaTiNg cAsE), how modern culture uses it for playful emphasis, and when to avoid it.',
    category: 'Typography',
    publishedDate: 'November 28, 2026',
    readTime: '4 min read',
    excerpt:
      'From early internet handles to playful sarcasm online, alternating case has carved out a surprisingly memorable place in digital communication.',
    intro: [
      'Alternating case—sometimes playfully called SpongeBob case or studly caps—switches back and forth between lowercase and uppercase letters: "aLtErNaTiNg cAsE". It is rarely meant for formal writing, yet almost everyone online recognizes its tone immediately.',
      'Because spoken sarcasm is hard to convey in plain text messages without voice inflection, creative typographic styles like alternating case emerged as a visual shorthand.',
    ],
    sections: [
      {
        heading: 'Where Alternating Case Came From',
        paragraphs: [
          'Long before modern memes, alternating capitalization appeared in 1990s bulletin boards, chat rooms, and gaming handles where users styled usernames without custom fonts or emojis. Years later, viral social media posts revived the style specifically to imitate a teasing, exaggerated voice.',
          'Doing it manually on a keyboard is surprisingly tedious because you have to tap Shift every other character while skipping spaces and punctuation. Using a dedicated alternating case converter generates clean, consistent alternation in one click.',
        ],
        example: {
          label: 'Playful Conversion',
          before: 'sure, I totally love waking up early on Monday.',
          after: 'sUrE, i ToTaLlY lOvE wAkInG uP eArLy On MoNdAy.',
        },
      },
      {
        heading: 'Accessibility Considerations',
        paragraphs: [
          'Keep alternating case strictly for lighthearted social posts, chats with friends, or creative headlines. Screen readers can occasionally mispronounce alternating letters as acronyms or spell them character by character, and readers with visual impairments or dyslexia find long alternating passages exhausting to decode.',
          'For public announcements, customer emails, and documentation, stick to standard Sentence case or Title Case so every reader can understand your message comfortably.',
        ],
      },
    ],
    relatedSlugs: [
      'how-to-fix-caps-lock-text',
      'uppercase-in-design-typography',
      'choosing-case-for-emails-and-documents',
    ],
  },
  {
    slug: 'choosing-case-for-emails-and-documents',
    title: 'Choosing the Right Text Case for Emails, Resumes, and Documents',
    metaDescription:
      'Learn the best capitalization conventions for email subject lines, professional resumes, academic reports, and everyday business documents.',
    category: 'Productivity',
    publishedDate: 'November 25, 2026',
    readTime: '5 min read',
    excerpt:
      'Subtle capitalization habits signal attention to detail on resumes, proposals, and email subject lines. Here is what works best for each format.',
    intro: [
      'Before anyone reads your full proposal, resume, or email body, their eyes land on the subject line, section headings, and job titles. Clean, consistent capitalization communicates care and professionalism immediately—while random casing looks rushed.',
      'Fortunately, a few reliable habits cover nearly every everyday document you write.',
    ],
    sections: [
      {
        heading: 'Email Subject Lines',
        paragraphs: [
          'Sentence case is usually the strongest choice for everyday work emails: "Updated timeline for Q1 launch" feels direct, human, and calm inside a busy inbox. Reserve Title Case for formal newsletters, event invitations, or official announcements.',
          'Skip ALL CAPS subject lines completely. Not only do they read like an emergency, email spam filters sometimes penalize heavily capitalized subjects by routing them away from the main inbox.',
        ],
      },
      {
        heading: 'Resumes and Cover Letters',
        paragraphs: [
          'Consistency beats strict dogma on a resume. If you format section headers in clean uppercase ("EXPERIENCE", "EDUCATION") with subtle letter spacing, make sure every single section header matches. Use Title Case for job titles and company names ("Senior Product Designer"), and Sentence case for every bullet describing your achievements.',
          'Also double-check acronyms and technical tools: write "JavaScript," "SQL," "GitHub," and "PostgreSQL" using each brand’s exact casing rather than forcing an entire skills list through lowercase or uppercase.',
        ],
      },
      {
        heading: 'Reports and Slide Decks',
        paragraphs: [
          'In long reports, reserve Title Case for the cover title and major chapter titles, then drop down to Sentence case for subheadings so the hierarchy feels clear without visual noise. Whenever you paste notes from multiple contributors into one shared document, run mismatched paragraphs through our converter so every heading follows one clean standard.',
        ],
      },
    ],
    relatedSlugs: [
      'title-case-rules-guide',
      'sentence-case-vs-title-case',
      'how-to-fix-caps-lock-text',
    ],
  },
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((article) => article.slug === slug);
}
