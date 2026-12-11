import resume from '../../../resume.json';

/** Certifications that show first, in this order. Others keep resume order. */
const FIRST_CERTIFICATES = ['CKS', 'CKAD', 'CKA', 'KCNA'];

/** Generic keywords that say nothing new on a model card. */
const SKIPPED_KEYWORDS = ['LLM fine-tuning'];

const monthYear = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

/**
 * Makes a short method line from the first highlight.
 * "LoRA fine-tune (rank 16) of Qwen3-Coder-30B-A3B-Instruct with ..."
 * becomes "LoRA fine-tune of Qwen3-Coder-30B-A3B".
 */
export function getMethodLine(highlight = '') {
  const match = highlight.match(
    /^(.*?fine-tune)(?:\s*\([^)]*\))?\s+of\s+(\S+)/,
  );
  if (!match) return '';
  return `${match[1]} of ${match[2].replace(/-Instruct$/, '')}`;
}

function getAcronym(name) {
  const match = name.match(/\(([A-Z0-9]+)\)\s*$/);
  return match ? match[1] : '';
}

function getRank(certificate) {
  const rank = FIRST_CERTIFICATES.indexOf(getAcronym(certificate.name));
  return rank === -1 ? FIRST_CERTIFICATES.length : rank;
}

/** Released models, ready to show as cards. */
export const models = (resume.projects ?? []).map(project => ({
  name: project.name,
  url: project.url,
  description: project.description,
  method: getMethodLine(project.highlights?.[0]),
  keywords: (project.keywords ?? [])
    .filter(keyword => !SKIPPED_KEYWORDS.includes(keyword))
    .slice(0, 3),
}));

/** Focus topics, grouped as in the resume. */
export const interests = resume.interests ?? [];

/** Certifications: Kubernetes first, then the rest in resume order. */
export const certificates = (resume.certificates ?? [])
  .map((certificate, index) => ({ ...certificate, index }))
  .sort((a, b) => getRank(a) - getRank(b) || a.index - b.index)
  .map(certificate => ({
    name: certificate.name,
    issuer: certificate.issuer,
    url: certificate.url,
    date: certificate.date,
    month: monthYear.format(new Date(certificate.date)),
  }));
