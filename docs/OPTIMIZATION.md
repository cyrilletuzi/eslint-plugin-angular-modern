# Optimization

Some things may already be reported by other lint rules or compiler options. If so, some rules can be disabled for optimization.

Note it is advanced optimization: the rules already have a minimal cost, so the performance gain may be negligeable.

## Deprecated APIs

Some Angular APIs are explicitly marked as deprecated, and thus can already be reported by the `@typescript-eslint/no-deprecated` lint rule or the TypeScript ESLint `strictTypeChecked` preset which enables it by default (both require [typed linting](https://typescript-eslint.io/getting-started/typed-linting)). In that case:

```javascript
const { defineConfig } = require('eslint/config');
const tseslint = require('typescript-eslint');
const angularModern = require('eslint-plugin-angular-modern');

module.exports = defineConfig({
  files: ['**/*.ts'],
  languageOptions: {
    parserOptions: {
      projectService: true, // ⬅️ required
    },
  },
  extends: [
    tseslint.configs.strictTypeChecked, // ⬅️ this preset enabled
    angularModern.configs.recommended,
  ],
  rules: {
    '@typescript-eslint/no-deprecated': 'error', // ⬅️ or this rule enabled
    'eslint-plugin-angular-modern/no-canload-class': 'off',
    'eslint-plugin-angular-modern/no-httpclientmodule': 'off',
    'eslint-plugin-angular-modern/no-httpclientxsrfmodule': 'off',
    'eslint-plugin-angular-modern/no-httpclienttestingmodule': 'off',
    'eslint-plugin-angular-modern/no-platformbrowserdynamic': 'off',
    'eslint-plugin-angular-modern/no-routertestingmodule': 'off',
    'eslint-plugin-angular-modern/no-animations-import': 'off', // Angular >= 20.2
    'eslint-plugin-angular-modern/no-component-animations': 'off', // Angular >= 20.2
    'eslint-plugin-angular-modern/no-platformbrowser-animations-import': 'off', // Angular >= 20.2
    'eslint-plugin-angular-modern/no-browseranimationsmodule': 'off', // Angular >= 20.2
    'eslint-plugin-angular-modern/no-noopanimationsmodule': 'off', // Angular >= 20.2
    'eslint-plugin-angular-modern/no-withjsonpsupport': 'off', // Angular >= 22.1
    'eslint-plugin-angular-modern/no-httpclientjsonpmodule': 'off', // Angular >= 22.1
  },
});
```

## Strict standalone

If the project is already using the `strictStandalone` Angular compiler options, in `tsconfig.json`:

```json
{
  "angularCompilerOptions": {
    "strictStandalone": true,
  }
}
```

Then some rules can be disabled:

```javascript
const { defineConfig } = require('eslint/config');
const angularModern = require('eslint-plugin-angular-modern');

module.exports = defineConfig({
  files: ['**/*.ts'],
  extends: [
    angularModern.configs.recommended,
  ],
  rules: {
    'eslint-plugin-angular-modern/no-ngmodule-component': 'off',
    'eslint-plugin-angular-modern/no-ngmodule-directive': 'off',
    'eslint-plugin-angular-modern/no-ngmodule-pipe': 'off',
  },
});
```

[Back to README](../README.md)
