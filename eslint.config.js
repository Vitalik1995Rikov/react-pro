import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import importPlugin from 'eslint-plugin-import';
import boundaries from 'eslint-plugin-boundaries';
import tsParser from '@typescript-eslint/parser';
import prettier from 'eslint-config-prettier';

export default [
  { ignores: ['dist/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,

  {
    files: ['**/*.{js,jsx,ts,tsx}'],

    languageOptions: {
      parser: tsParser,
      ecmaVersion: 2020,
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node },
    },

    plugins: {
      react,
      'react-hooks': reactHooks,
      'jsx-a11y': jsxA11y,
      import: importPlugin,
      boundaries,
    },

    settings: {
      'import/resolver': { typescript: { project: './tsconfig.json' } },
      react: {
        version: 'detect',
      },

      'boundaries/files': [{ category: 'entry', pattern: 'src/main.tsx' }],
      'boundaries/elements': [
        { type: 'shared', pattern: 'src/shared' },
        { type: 'entities', pattern: 'src/entities/*' },
        { type: 'features', pattern: 'src/features/*' },
        { type: 'widgets', pattern: 'src/widgets/*' },
        { type: 'pages', pattern: 'src/pages/*' },
        { type: 'app', pattern: 'src/app' },
      ],
    },

    rules: {
      ...react.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.configs.recommended.rules,
      ...importPlugin.configs.recommended.rules,

      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: [
            {
              from: { file: { categories: 'entry' } },
              allow: [{ to: { element: { type: ['app', 'shared'] } } }],
            },
            {
              from: { element: { type: 'app' } },
              allow: [
                {
                  to: { element: { type: ['pages', 'widgets', 'features', 'entities', 'shared'] } },
                },
              ],
            },
            {
              from: { element: { type: 'features' } },
              allow: [{ to: { element: { type: ['shared', 'entities'] } } }],
            },
            {
              from: { element: { type: 'entities' } },
              allow: [{ to: { element: { type: ['shared'] } } }],
            },
            {
              from: { element: { type: 'widgets' } },
              allow: [{ to: { element: { type: ['shared', 'features', 'entities'] } } }],
            },
            {
              from: { element: { type: 'pages' } },
              allow: [{ to: { element: { type: ['widgets', 'features', 'entities', 'shared'] } } }],
            },
          ],
        },
      ],
    },
  },
  prettier,
];
