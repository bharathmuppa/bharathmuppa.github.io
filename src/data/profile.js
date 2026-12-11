/**
 * Site-wide profile facts. Values come from resume.json at the repo root.
 * Change a link or a URL here, not in the components.
 */

/** Résumé download. Move to https://cv.bharath.fyi later: change only this line. */
export const RESUME_URL = '/assets/BharathMuppa_CV.pdf';

/** First working day. Years of experience are calculated from this date. */
export const CAREER_START_DATE = new Date(2013, 11, 24); // 24 Dec 2013 (month is 0-based)

/** Full years of experience on the given date (default: today). */
export function getYearsOfExperience(today = new Date()) {
  const start = CAREER_START_DATE;
  let years = today.getFullYear() - start.getFullYear();
  const isBeforeAnniversary =
    today.getMonth() < start.getMonth() ||
    (today.getMonth() === start.getMonth() &&
      today.getDate() < start.getDate());
  if (isBeforeAnniversary) years -= 1;
  return years;
}

export const PROFILE = {
  name: 'Bharath Muppa',
  initials: 'BM',
  role: 'Senior Applications Engineer',
  company: 'ASML',
  location: 'Eindhoven, Netherlands',
  photo: '/assets/images/profile/headshot.jpg',
  summary:
    'I design and build secure, scalable full-stack web applications with Angular, Spring Boot, Azure and Kubernetes, and help teams deliver sooner on a solid foundation. Currently building AI foundation and AI factory setups for organizations.',
  email: 'bharathmuppa@gmail.com',
  /** Shown in the header only, not in the résumé. `href` is optional. */
  creatorOf: [
    { name: 'ng-nomads', href: 'https://github.com/ng-nomads' },
    { name: 'Mahaakurma' },
    { name: 'Mahaavaraaha', href: 'https://mahaavaraaha.com' },
  ],
};

/** Social profiles. `icon` is a key of ICONS in shared/icons/icons.js. */
export const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    icon: 'linkedin',
    href: 'https://www.linkedin.com/in/bharathmuppa/',
  },
  { label: 'GitHub', icon: 'github', href: 'https://github.com/bharathmuppa' },
  {
    label: 'Articles on dev.to',
    icon: 'dev',
    href: 'https://dev.to/bharathmuppa',
  },
  {
    label: 'Twitter (views are my own)',
    icon: 'twitter',
    href: 'https://twitter.com/myselfbharath',
  },
  {
    label: 'Models on Hugging Face',
    icon: 'huggingface',
    href: 'https://huggingface.co/bharathmuppa',
  },
  {
    label: 'Writing on Substack',
    icon: 'substack',
    href: 'https://bharathmuppa.substack.com/',
  },
  {
    label: 'Verified badges on Credly',
    icon: 'credly',
    href: 'https://www.credly.com/users/bharathmuppa',
  },
  { label: 'Email', icon: 'email', href: 'mailto:bharathmuppa@gmail.com' },
];

/** In-page sections, in page order. */
export const SECTIONS = [
  { id: 'about-me', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'articles', label: 'Articles' },
  { id: 'musings', label: 'Musings' },
];
