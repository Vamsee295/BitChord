/**
 * Lyric translation languages and client-side Google Translate helper.
 *
 * Languages match Android's shared TranslationLanguages.kt so the web player
 * supports the exact same destination set.
 */

export interface TranslationLanguage {
  code: string;
  fallbackName: string;
}

export const TRANSLATION_LANGUAGES: readonly TranslationLanguage[] = [
  { code: 'af', fallbackName: 'Afrikaans' },
  { code: 'sq', fallbackName: 'Albanian' },
  { code: 'am', fallbackName: 'Amharic' },
  { code: 'ar', fallbackName: 'Arabic' },
  { code: 'hy', fallbackName: 'Armenian' },
  { code: 'as', fallbackName: 'Assamese' },
  { code: 'ay', fallbackName: 'Aymara' },
  { code: 'az', fallbackName: 'Azerbaijani' },
  { code: 'bm', fallbackName: 'Bambara' },
  { code: 'eu', fallbackName: 'Basque' },
  { code: 'be', fallbackName: 'Belarusian' },
  { code: 'bn', fallbackName: 'Bengali' },
  { code: 'bho', fallbackName: 'Bhojpuri' },
  { code: 'bs', fallbackName: 'Bosnian' },
  { code: 'bg', fallbackName: 'Bulgarian' },
  { code: 'ca', fallbackName: 'Catalan' },
  { code: 'ceb', fallbackName: 'Cebuano' },
  { code: 'ny', fallbackName: 'Chichewa' },
  { code: 'zh-CN', fallbackName: 'Chinese (Simplified)' },
  { code: 'zh-TW', fallbackName: 'Chinese (Traditional)' },
  { code: 'co', fallbackName: 'Corsican' },
  { code: 'hr', fallbackName: 'Croatian' },
  { code: 'cs', fallbackName: 'Czech' },
  { code: 'da', fallbackName: 'Danish' },
  { code: 'dv', fallbackName: 'Dhivehi' },
  { code: 'doi', fallbackName: 'Dogri' },
  { code: 'nl', fallbackName: 'Dutch' },
  { code: 'en', fallbackName: 'English' },
  { code: 'eo', fallbackName: 'Esperanto' },
  { code: 'et', fallbackName: 'Estonian' },
  { code: 'ee', fallbackName: 'Ewe' },
  { code: 'tl', fallbackName: 'Filipino' },
  { code: 'fi', fallbackName: 'Finnish' },
  { code: 'fr', fallbackName: 'French' },
  { code: 'fy', fallbackName: 'Frisian' },
  { code: 'gl', fallbackName: 'Galician' },
  { code: 'ka', fallbackName: 'Georgian' },
  { code: 'de', fallbackName: 'German' },
  { code: 'el', fallbackName: 'Greek' },
  { code: 'gn', fallbackName: 'Guarani' },
  { code: 'gu', fallbackName: 'Gujarati' },
  { code: 'ht', fallbackName: 'Haitian Creole' },
  { code: 'ha', fallbackName: 'Hausa' },
  { code: 'haw', fallbackName: 'Hawaiian' },
  { code: 'iw', fallbackName: 'Hebrew' },
  { code: 'hi', fallbackName: 'Hindi' },
  { code: 'hmn', fallbackName: 'Hmong' },
  { code: 'hu', fallbackName: 'Hungarian' },
  { code: 'is', fallbackName: 'Icelandic' },
  { code: 'ig', fallbackName: 'Igbo' },
  { code: 'ilo', fallbackName: 'Ilocano' },
  { code: 'id', fallbackName: 'Indonesian' },
  { code: 'ga', fallbackName: 'Irish' },
  { code: 'it', fallbackName: 'Italian' },
  { code: 'ja', fallbackName: 'Japanese' },
  { code: 'jw', fallbackName: 'Javanese' },
  { code: 'kn', fallbackName: 'Kannada' },
  { code: 'kk', fallbackName: 'Kazakh' },
  { code: 'km', fallbackName: 'Khmer' },
  { code: 'rw', fallbackName: 'Kinyarwanda' },
  { code: 'gom', fallbackName: 'Konkani' },
  { code: 'ko', fallbackName: 'Korean' },
  { code: 'kri', fallbackName: 'Krio' },
  { code: 'ku', fallbackName: 'Kurdish (Kurmanji)' },
  { code: 'ckb', fallbackName: 'Kurdish (Sorani)' },
  { code: 'ky', fallbackName: 'Kyrgyz' },
  { code: 'lo', fallbackName: 'Lao' },
  { code: 'la', fallbackName: 'Latin' },
  { code: 'lv', fallbackName: 'Latvian' },
  { code: 'ln', fallbackName: 'Lingala' },
  { code: 'lt', fallbackName: 'Lithuanian' },
  { code: 'lg', fallbackName: 'Luganda' },
  { code: 'lb', fallbackName: 'Luxembourgish' },
  { code: 'mk', fallbackName: 'Macedonian' },
  { code: 'mai', fallbackName: 'Maithili' },
  { code: 'mg', fallbackName: 'Malagasy' },
  { code: 'ms', fallbackName: 'Malay' },
  { code: 'ml', fallbackName: 'Malayalam' },
  { code: 'mt', fallbackName: 'Maltese' },
  { code: 'mi', fallbackName: 'Maori' },
  { code: 'mr', fallbackName: 'Marathi' },
  { code: 'mni-Mtei', fallbackName: 'Meiteilon (Manipuri)' },
  { code: 'lus', fallbackName: 'Mizo' },
  { code: 'mn', fallbackName: 'Mongolian' },
  { code: 'my', fallbackName: 'Myanmar (Burmese)' },
  { code: 'ne', fallbackName: 'Nepali' },
  { code: 'no', fallbackName: 'Norwegian' },
  { code: 'or', fallbackName: 'Odia (Oriya)' },
  { code: 'om', fallbackName: 'Oromo' },
  { code: 'ps', fallbackName: 'Pashto' },
  { code: 'fa', fallbackName: 'Persian' },
  { code: 'pl', fallbackName: 'Polish' },
  { code: 'pt', fallbackName: 'Portuguese' },
  { code: 'pa', fallbackName: 'Punjabi' },
  { code: 'qu', fallbackName: 'Quechua' },
  { code: 'ro', fallbackName: 'Romanian' },
  { code: 'ru', fallbackName: 'Russian' },
  { code: 'sm', fallbackName: 'Samoan' },
  { code: 'sa', fallbackName: 'Sanskrit' },
  { code: 'gd', fallbackName: 'Scots Gaelic' },
  { code: 'nso', fallbackName: 'Sepedi' },
  { code: 'sr', fallbackName: 'Serbian' },
  { code: 'st', fallbackName: 'Sesotho' },
  { code: 'sn', fallbackName: 'Shona' },
  { code: 'sd', fallbackName: 'Sindhi' },
  { code: 'si', fallbackName: 'Sinhala' },
  { code: 'sk', fallbackName: 'Slovak' },
  { code: 'sl', fallbackName: 'Slovenian' },
  { code: 'so', fallbackName: 'Somali' },
  { code: 'es', fallbackName: 'Spanish' },
  { code: 'su', fallbackName: 'Sundanese' },
  { code: 'sw', fallbackName: 'Swahili' },
  { code: 'sv', fallbackName: 'Swedish' },
  { code: 'tg', fallbackName: 'Tajik' },
  { code: 'ta', fallbackName: 'Tamil' },
  { code: 'tt', fallbackName: 'Tatar' },
  { code: 'te', fallbackName: 'Telugu' },
  { code: 'th', fallbackName: 'Thai' },
  { code: 'ti', fallbackName: 'Tigrinya' },
  { code: 'ts', fallbackName: 'Tsonga' },
  { code: 'tr', fallbackName: 'Turkish' },
  { code: 'tk', fallbackName: 'Turkmen' },
  { code: 'ak', fallbackName: 'Twi' },
  { code: 'uk', fallbackName: 'Ukrainian' },
  { code: 'ur', fallbackName: 'Urdu' },
  { code: 'ug', fallbackName: 'Uyghur' },
  { code: 'uz', fallbackName: 'Uzbek' },
  { code: 'vi', fallbackName: 'Vietnamese' },
  { code: 'cy', fallbackName: 'Welsh' },
  { code: 'xh', fallbackName: 'Xhosa' },
  { code: 'yi', fallbackName: 'Yiddish' },
  { code: 'yo', fallbackName: 'Yoruba' },
  { code: 'zu', fallbackName: 'Zulu' },
];

const byCode = new Map(TRANSLATION_LANGUAGES.map((l) => [l.code.toLowerCase(), l]));
const displayNames =
  typeof Intl !== 'undefined' && 'DisplayNames' in Intl
    ? new Intl.DisplayNames([navigator.language || 'en'], { type: 'language' })
    : null;

/** Human-readable language label, matching Android's translationLanguageName(). */
export function translationLanguageName(code: string): string {
  const entry = byCode.get(code.toLowerCase());
  // Keep script-specific subtags (zh-CN, zh-TW, mni-Mtei) exact from the curated list.
  if (!code.includes('-') && displayNames) {
    try {
      const label = displayNames.of(code);
      if (label && label.toLowerCase() !== code.toLowerCase()) {
        return label.charAt(0).toUpperCase() + label.slice(1);
      }
    } catch {
      // fall through to curated table
    }
  }
  return entry?.fallbackName ?? code;
}

const BATCH_LIMIT_CHARS = 1500;
const FETCH_TIMEOUT_MS = 8000;
const MAX_CACHE_ENTRIES = 24;

const translationCache = new Map<string, string[]>();

async function translateBatch(batch: string[], targetLang: string, signal?: AbortSignal): Promise<string[]> {
  const joined = batch.join('\n');
  const url =
    `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto` +
    `&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(joined)}`;

  const timeout = new AbortController();
  const timer = setTimeout(() => timeout.abort(), FETCH_TIMEOUT_MS);
  const onParentAbort = () => timeout.abort();
  signal?.addEventListener('abort', onParentAbort, { once: true });

  try {
    const res = await fetch(url, { signal: timeout.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as [Array<[string]>?];
    const full = data?.[0]?.map((seg) => seg?.[0] ?? '').join('') ?? '';
    const lines = full.split('\n');
    return batch.map((orig, i) => lines[i] ?? orig);
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onParentAbort);
  }
}

/**
 * Translates an array of lyric lines into [targetLang], preserving empty slots.
 * Results are cached in memory per (targetLang, lines).
 */
export async function translateLines(
  lines: string[],
  targetLang: string,
  signal?: AbortSignal,
): Promise<string[]> {
  if (!lines.length) return [];

  const cacheKey = `${targetLang}\u0000${lines.join('\u0001')}`;
  const cached = translationCache.get(cacheKey);
  if (cached) return cached;

  const nonEmptyIndices: number[] = [];
  const toTranslate: string[] = [];
  lines.forEach((text, i) => {
    if (text.trim()) {
      nonEmptyIndices.push(i);
      toTranslate.push(text);
    }
  });

  if (!toTranslate.length) return lines;

  const translated = new Array<string>(toTranslate.length).fill('');
  let batch: string[] = [];
  let batchIndices: number[] = [];
  let batchChars = 0;

  const flush = async () => {
    if (!batch.length) return;
    const out = await translateBatch(batch, targetLang, signal);
    batchIndices.forEach((origIdx, i) => {
      translated[origIdx] = out[i] ?? batch[i] ?? '';
    });
    batch = [];
    batchIndices = [];
    batchChars = 0;
  };

  for (let i = 0; i < toTranslate.length; i++) {
    const text = toTranslate[i]!;
    if (batch.length > 0 && batchChars + text.length + 1 > BATCH_LIMIT_CHARS) {
      await flush();
    }
    batch.push(text);
    batchIndices.push(i);
    batchChars += text.length + 1;
  }
  await flush();

  const result = [...lines];
  nonEmptyIndices.forEach((lineIdx, i) => {
    result[lineIdx] = translated[i] || lines[lineIdx]!;
  });

  if (translationCache.size >= MAX_CACHE_ENTRIES) {
    const oldest = translationCache.keys().next().value;
    if (oldest !== undefined) translationCache.delete(oldest);
  }
  translationCache.set(cacheKey, result);
  return result;
}
