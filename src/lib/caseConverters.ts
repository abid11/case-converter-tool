export type CaseFormatId =
  | 'upper'
  | 'lower'
  | 'title'
  | 'sentence'
  | 'camel'
  | 'pascal'
  | 'snake'
  | 'kebab'
  | 'alternating'
  | 'capitalized'
  | 'inverse';

export interface CaseFormatMeta {
  id: CaseFormatId;
  label: string;
  preview: string;
  description: string;
}

export const CASE_FORMATS: CaseFormatMeta[] = [
  {
    id: 'upper',
    label: 'UPPERCASE',
    preview: 'HELLO WORLD',
    description: 'Converts every letter to capitals.',
  },
  {
    id: 'lower',
    label: 'lowercase',
    preview: 'hello world',
    description: 'Converts every letter to small case.',
  },
  {
    id: 'title',
    label: 'Title Case',
    preview: 'The Art of Writing',
    description: 'Capitalizes main words; keeps minor words lowercase.',
  },
  {
    id: 'sentence',
    label: 'Sentence case',
    preview: 'First letter capitalized.',
    description: 'Capitalizes the first letter of each sentence.',
  },
  {
    id: 'camel',
    label: 'camelCase',
    preview: 'userProfileName',
    description: 'Strips punctuation and joins words starting lowercase.',
  },
  {
    id: 'pascal',
    label: 'PascalCase',
    preview: 'UserProfileName',
    description: 'Strips punctuation and capitalizes every joined word.',
  },
  {
    id: 'snake',
    label: 'snake_case',
    preview: 'user_profile_name',
    description: 'Lowercase words joined with underscores.',
  },
  {
    id: 'kebab',
    label: 'kebab-case',
    preview: 'user-profile-name',
    description: 'Lowercase words joined with hyphens for URLs and CSS.',
  },
  {
    id: 'alternating',
    label: 'aLtErNaTiNg',
    preview: 'aLtErNaTiNg CaSe',
    description: 'Alternates between lowercase and uppercase letters.',
  },
  {
    id: 'capitalized',
    label: 'Capitalized',
    preview: 'Every Word Starts Big',
    description: 'Capitalizes the first letter of every word.',
  },
  {
    id: 'inverse',
    label: 'inverse',
    preview: 'sWAP eVERY lETTER',
    description: 'Swaps uppercase letters to lowercase and vice versa.',
  },
];

const MINOR_WORDS = new Set([
  'a',
  'an',
  'and',
  'as',
  'at',
  'but',
  'by',
  'for',
  'in',
  'nor',
  'of',
  'on',
  'or',
  'per',
  'so',
  'the',
  'to',
  'up',
  'via',
  'yet',
]);

/**
 * Splits a single line of text into clean alphanumeric words.
 * Strips punctuation (merging apostrophes inside words like "don't" -> "dont"),
 * splits underscores, hyphens, whitespace, and camelCase/acronym boundaries.
 */
function extractWords(line: string): string[] {
  const withoutApostrophes = line.replace(/['’`]/g, '');
  // Replace non-letter/non-digit characters with spaces
  const separated = withoutApostrophes
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    // Split acronym followed by normal word: "HTMLParser" -> "HTML Parser"
    .replace(/(\p{Lu}+)(\p{Lu}\p{Ll})/gu, '$1 $2')
    // Split lowercase or digit followed by uppercase: "fooBar" -> "foo Bar", "v2Api" -> "v2 Api"
    .replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, '$1 $2')
    .trim();

  if (!separated) {
    return [];
  }
  return separated.split(/\s+/).filter(Boolean);
}

function capitalizeWord(word: string): string {
  if (!word) return '';
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

function convertPerLine(text: string, transformer: (line: string) => string): string {
  return text
    .split(/\r?\n/)
    .map((line) => (line.trim() === '' ? '' : transformer(line)))
    .join('\n');
}

export function toUpperCase(text: string): string {
  return text.toUpperCase();
}

export function toLowerCase(text: string): string {
  return text.toLowerCase();
}

export function toCapitalizedCase(text: string): string {
  const lower = text.toLowerCase();
  // Capitalize first letter of each word, ignoring letters immediately following apostrophes
  return lower.replace(/(^|[^\p{L}\p{N}'’])(\p{L})/gu, (_match, prefix: string, letter: string) => {
    return prefix + letter.toUpperCase();
  });
}

export function toTitleCase(text: string): string {
  return text
    .split(/(\r?\n)/)
    .map((line) => {
      if (line === '\n' || line === '\r\n' || !line.trim()) {
        return line;
      }

      // Tokenize into words (including hyphenated parts) and separators
      const tokens = line.split(/(\s+)/);
      const wordIndices: number[] = [];
      tokens.forEach((token, idx) => {
        if (token && !/^\s+$/.test(token) && /\p{L}/u.test(token)) {
          wordIndices.push(idx);
        }
      });

      const firstWordIdx = wordIndices[0];
      const lastWordIdx = wordIndices[wordIndices.length - 1];

      let forceNextCap = true;

      return tokens
        .map((token, idx) => {
          if (/^\s+$/.test(token) || !token) {
            return token;
          }

          const shouldForceCap = forceNextCap || idx === firstWordIdx || idx === lastWordIdx;

          // Handle hyphenated/slashed/underscored compounds by processing each sub-part
          const subParts = token.split(/(-|—|–|\/|_)/);
          const converted = subParts
            .map((part, partIdx) => {
              if (!part || /^(-|—|–|\/|_)$/.test(part)) {
                return part;
              }
              const coreMatch = part.match(/^([^\p{L}\p{N}]*)([\p{L}\p{N}'’]+)([^\p{L}\p{N}]*)$/u);
              if (!coreMatch) {
                return part;
              }
              const [, leading, core, trailing] = coreMatch;
              const lowerCore = core.toLowerCase();
              const isEdgePart = partIdx === 0 || partIdx === subParts.length - 1;
              const isMinor = MINOR_WORDS.has(lowerCore);

              if (shouldForceCap && partIdx === 0) {
                return leading + capitalizeWord(core) + trailing;
              }
              if (leading.includes('(') || leading.includes('[') || leading.includes('"') || leading.includes('“')) {
                return leading + capitalizeWord(core) + trailing;
              }
              if (isMinor && !(idx === lastWordIdx && isEdgePart)) {
                return leading + lowerCore + trailing;
              }
              return leading + capitalizeWord(core) + trailing;
            })
            .join('');

          // Force next word capitalized after colon or sentence-ending punctuation
          forceNextCap = /[:.!?]$/.test(token.replace(/["'”’)\]]+$/g, '')) || /[—–]$/.test(token);

          return converted;
        })
        .join('');
    })
    .join('');
}

export function toSentenceCase(text: string): string {
  const lower = text.toLowerCase();
  // Capitalize first letter of text, after sentence punctuation (. ! ?), or after newline
  let result = lower.replace(
    /(^\s*|[\n\r]+\s*|[.!?]+[\s"'”’)\]]*)(\p{L})/gu,
    (_match, prefix: string, letter: string) => {
      return prefix + letter.toUpperCase();
    }
  );
  // Restore standalone English pronoun "I" and common contractions
  result = result.replace(/\bi(?=(?:['’](?:m|ve|ll|d))?\b)/g, 'I');
  return result;
}

export function toCamelCase(text: string): string {
  return convertPerLine(text, (line) => {
    const words = extractWords(line);
    if (words.length === 0) return '';
    return words
      .map((word, index) => (index === 0 ? word.toLowerCase() : capitalizeWord(word)))
      .join('');
  });
}

export function toPascalCase(text: string): string {
  return convertPerLine(text, (line) => {
    const words = extractWords(line);
    if (words.length === 0) return '';
    return words.map(capitalizeWord).join('');
  });
}

export function toSnakeCase(text: string): string {
  return convertPerLine(text, (line) => {
    const words = extractWords(line);
    return words.map((word) => word.toLowerCase()).join('_');
  });
}

export function toKebabCase(text: string): string {
  return convertPerLine(text, (line) => {
    const words = extractWords(line);
    return words.map((word) => word.toLowerCase()).join('-');
  });
}

export function toAlternatingCase(text: string): string {
  let toggleLower = true;
  let result = '';
  for (const char of text) {
    if (/\p{L}/u.test(char)) {
      result += toggleLower ? char.toLowerCase() : char.toUpperCase();
      toggleLower = !toggleLower;
    } else {
      result += char;
    }
  }
  return result;
}

export function toInverseCase(text: string): string {
  let result = '';
  for (const char of text) {
    const upper = char.toUpperCase();
    const lower = char.toLowerCase();
    if (char === upper && char !== lower) {
      result += lower;
    } else if (char === lower && char !== upper) {
      result += upper;
    } else {
      result += char;
    }
  }
  return result;
}

export function convertCase(text: string, format: CaseFormatId): string {
  switch (format) {
    case 'upper':
      return toUpperCase(text);
    case 'lower':
      return toLowerCase(text);
    case 'title':
      return toTitleCase(text);
    case 'sentence':
      return toSentenceCase(text);
    case 'camel':
      return toCamelCase(text);
    case 'pascal':
      return toPascalCase(text);
    case 'snake':
      return toSnakeCase(text);
    case 'kebab':
      return toKebabCase(text);
    case 'alternating':
      return toAlternatingCase(text);
    case 'capitalized':
      return toCapitalizedCase(text);
    case 'inverse':
      return toInverseCase(text);
  }
}

export interface TextStats {
  words: number;
  charsWithSpaces: number;
  charsWithoutSpaces: number;
  sentences: number;
}

export function computeTextStats(text: string): TextStats {
  const charsWithSpaces = text.length;
  const charsWithoutSpaces = text.replace(/\s/g, '').length;
  const trimmed = text.trim();

  if (!trimmed) {
    return {
      words: 0,
      charsWithSpaces: 0,
      charsWithoutSpaces: 0,
      sentences: 0,
    };
  }

  const words = trimmed.split(/\s+/).filter(Boolean).length;
  const sentenceMatches = trimmed.match(/[^.!?\r\n]+[.!?]+/g);
  const trailingFragment = trimmed
    .replace(/[^.!?\r\n]+[.!?]+/g, '')
    .trim();
  const sentences =
    (sentenceMatches ? sentenceMatches.length : 0) +
    (trailingFragment.length > 0 && /[\p{L}\p{N}]/u.test(trailingFragment) ? 1 : 0);

  return {
    words,
    charsWithSpaces,
    charsWithoutSpaces,
    sentences: Math.max(sentences, 1),
  };
}
