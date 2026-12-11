import js from '@eslint/js';
import globals from 'globals';
import lit from 'eslint-plugin-lit';
import prettier from 'eslint-config-prettier';

export default [
  { ignores: ['dist/', 'node_modules/', 'public/'] },
  js.configs.recommended,
  lit.configs['flat/recommended'],
  {
    files: ['**/*.js'],
    languageOptions: { globals: { ...globals.browser } },
  },
  {
    // Old commented-out markup still contains bindings; remove with the dead markup later.
    files: [
      'src/views/skills/skills.component.js',
      'src/views/shared/skill-meter/skill-meter.component.js',
    ],
    rules: { 'lit/binding-positions': 'off' },
  },
  {
    files: ['vite.config.js', 'eslint.config.js'],
    languageOptions: { globals: { ...globals.node } },
  },
  prettier,
];
