const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  js.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'commonjs',
      globals: { ...globals.node },
    },
    rules: {
      // Express error handlers must have 4 parameters, even if `next` is unused
      'no-unused-vars': ['error', { argsIgnorePattern: '^next$' }],
    },
  },
  { ignores: ['node_modules/', 'public/'] },
];