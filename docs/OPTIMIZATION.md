# Optimization

Some things may already be reported by other lint rules or compiler options. If so, some rules can be disabled for optimization.

Note that this is an advanced optimization: the rules already have a minimal cost, so the performance gain may be negligible.

## Deprecated APIs

Some Angular APIs are explicitly marked as deprecated, and thus can already be reported by the `no-deprecated` lint rule (or the TypeScript ESLint `strictTypeChecked` preset which enables it by default). In that case, some rules can be disabled with the `disableNoDeprecatedDuplicates` preset:

### ESLint

```javascript
const { defineConfig } = require('eslint/config');
const tseslint = require('typescript-eslint');
const angularModern = require('eslint-plugin-angular-modern');

module.exports = defineConfig({
  files: ['**/*.ts'],
  languageOptions: {
    parserOptions: {
      projectService: true, // ⬅️ required, see https://typescript-eslint.io/getting-started/typed-linting/
    },
  },
  extends: [
    tseslint.configs.strictTypeChecked, // ⬅️ this preset enabled
    angularModern.configs.recommended,
    angularModern.configs.disableNoDeprecatedDuplicates, // ⬅️ AFTER other presets
  ],
  rules: {
    '@typescript-eslint/no-deprecated': 'error', // ⬅️ or this rule enabled
  },
});
```

### Oxlint

```jsonc
{
  "options": {
    "typeAware": true // ⬅️ required, see https://oxc.rs/docs/guide/usage/linter/type-aware
  },
  "extends": [
    "./node_modules/eslint-plugin-angular-modern/oxlint/recommended.json",
    "./node_modules/eslint-plugin-angular-modern/oxlint/disableNoDeprecatedDuplicates.json" // ⬅️ AFTER other presets
  ],
  "rules": {
    "typescript/no-deprecated": "error" // ⬅️ this rule enabled
  }
}
```

## Strict standalone

If the project is already using the `strictStandalone` Angular compiler option, in `tsconfig.json`:

```json
{
  "angularCompilerOptions": {
    "strictStandalone": true
  }
}
```

Then some rules can be disabled with the `disableStrictStandaloneDuplicates` preset:

### ESLint

```javascript
const { defineConfig } = require('eslint/config');
const angularModern = require('eslint-plugin-angular-modern');

module.exports = defineConfig({
  files: ['**/*.ts'],
  extends: [
    angularModern.configs.recommended,
    angularModern.configs.disableStrictStandaloneDuplicates, // ⬅️ AFTER other presets
  ],
});
```

### Oxlint

```jsonc
{
  "extends": [
    "./node_modules/eslint-plugin-angular-modern/oxlint/recommended.json",
    "./node_modules/eslint-plugin-angular-modern/oxlint/disableStrictStandaloneDuplicates.json" // ⬅️ AFTER other presets
  ]
}
```

## Angular ESLint

If the project is also using `angular-eslint`, some of its rules are redundant with this plugin and can be disabled, see the [Angular ESLint guide](./ANGULAR_ESLINT.md) for details.

[Back to README](../README.md)
