/**
 * Skills shown as circles in the Skills section, in display order.
 * Each skill lists public proof: certificates, models, repos, articles.
 * Only add proof that is public and the owner's own (no forks).
 */
const CREDLY = 'https://www.credly.com/users/bharathmuppa';
const HF = 'https://huggingface.co/bharathmuppa/';
const DEVTO = 'https://dev.to/';

export const SKILLS = [
  {
    name: 'AI Engineer',
    rating: 6,
    color: 'rgb(234, 12, 162)',
    summary: 'Fine-tunes and publishes open-weight code LLMs.',
    proof: {
      models: [
        { title: 'angular-coder-30b-a3b', url: `${HF}angular-coder-30b-a3b` },
        { title: 'spring-coder-30b-a3b', url: `${HF}spring-coder-30b-a3b` },
        { title: 'angular-coder-1.5b', url: `${HF}angular-coder-1.5b` },
      ],
      repos: [
        {
          title: 'angular-instruct dataset',
          url: 'https://huggingface.co/datasets/bharathmuppa/angular-instruct',
        },
        {
          title: 'spring-instruct dataset',
          url: 'https://huggingface.co/datasets/bharathmuppa/spring-instruct',
        },
      ],
    },
  },
  {
    name: 'Kubernetes',
    rating: 7,
    color: 'rgba(19, 12, 241, 1)',
    summary: 'Administers, develops for and secures Kubernetes clusters.',
    proof: {
      certificates: [
        {
          title: 'Certified Kubernetes Security Specialist (CKS)',
          meta: 'Nov 2026',
          url: CREDLY,
        },
        {
          title: 'Certified Kubernetes Application Developer (CKAD)',
          meta: 'Sep 2026',
          url: CREDLY,
        },
        {
          title: 'Certified Kubernetes Administrator (CKA)',
          meta: 'Apr 2026',
          url: CREDLY,
        },
        {
          title: 'Kubernetes and Cloud Native Associate (KCNA)',
          meta: 'Dec 2026',
          url: CREDLY,
        },
      ],
      repos: [
        {
          title: 'service-helm-wrapper',
          url: 'https://github.com/bharathmuppa/service-helm-wrapper',
        },
      ],
    },
  },
  {
    name: 'Azure',
    rating: 6,
    color: 'rgba(69, 83, 255, 0.7)',
    summary: 'Used daily at ASML with Terraform and Kubernetes (2021–present).',
    proof: {},
  },
  {
    name: 'Spring Boot',
    rating: 7,
    color: 'rgb(63, 160, 99)',
    summary:
      'Builds secure Java 21 services with Spring Boot and Spring Security.',
    proof: {
      models: [
        { title: 'spring-coder-30b-a3b', url: `${HF}spring-coder-30b-a3b` },
      ],
    },
  },
  {
    name: 'Angular',
    rating: 8,
    color: 'rgba(255, 0, 0, 1)',
    summary: 'Angular since v2; creator of the ng-nomads open-source tools.',
    proof: {
      models: [
        { title: 'angular-coder-30b-a3b', url: `${HF}angular-coder-30b-a3b` },
      ],
      repos: [
        {
          title: 'ng-nomads/neo-docs',
          url: 'https://github.com/ng-nomads/neo-docs',
        },
        {
          title: 'ng-nomads/storybook-addon-code',
          url: 'https://github.com/ng-nomads/storybook-addon-code',
        },
        {
          title: 'ng-nomads/ngflex2tailwind',
          url: 'https://github.com/ng-nomads/ngflex2tailwind',
        },
        {
          title: 'ng-nomads/tailwind2css',
          url: 'https://github.com/ng-nomads/tailwind2css',
        },
      ],
      articles: [
        {
          title: 'Angular Material MDC Migration Guide',
          url: `${DEVTO}bharathmuppa/complete-angular-mdc-migaration-guide-b3c`,
        },
        {
          title: 'Dynamic Tab Title in Angular',
          url: `${DEVTO}entangledcognition/dynamic-tab-title-in-angular-26jg`,
        },
        {
          title: 'Migrating from TSLint to ESLint and Prettier',
          url: `${DEVTO}entangledcognition/migrating-from-tslint-to-es-lint-formating-with-prettier-vs-code-workspaces-4pgi`,
        },
      ],
    },
  },
  {
    name: 'System Engineering',
    rating: 7,
    color: 'rgba(0, 0, 0, 1)',
    summary: 'Enterprise architecture and production system design.',
    proof: {
      certificates: [
        {
          title: 'TOGAF® Enterprise Architecture Foundation',
          meta: 'Nov 2026',
          url: CREDLY,
        },
        {
          title: 'Production System Design (OF300)',
          meta: 'Aug 2023',
          url: CREDLY,
        },
        {
          title: 'MongoDB Diagnostics and Performance Tuning (OF200)',
          meta: 'Aug 2023',
          url: CREDLY,
        },
      ],
      articles: [
        {
          title: 'CPU Bound vs I/O Bound',
          url: `${DEVTO}entangledcognition/cpu-bound-vs-i-o-bound-498i`,
        },
        {
          title: 'Chrome Multi-Process Architecture',
          url: `${DEVTO}entangledcognition/chrome-multi-processor-architecture-462m`,
        },
        {
          title: '32 bit vs 64 bit vs 128 bit',
          url: `${DEVTO}entangledcognition/32-bit-vs-64-bit-vs-128-bit-5d0i`,
        },
      ],
    },
  },
];
