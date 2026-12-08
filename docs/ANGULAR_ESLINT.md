# Angular ESLint

This lint package does not require `angular-eslint`, it only depends on TypeScript ESLint.

`angular-eslint` and `eslint-plugin-angular-modern` can be used together in a project, but some rules may be redundant. For better performance and avoid duplicate reports, specific rules can be disabled.

## With the `recommended` preset

If the project is using the `recommended` preset of this plugin, the redundant `angular-eslint` rules can be disabled with the `disableAngularEslintTsDuplicates` and `disableAngularEslintTemplateDuplicates` presets:

```javascript
const { defineConfig } = require('eslint/config');
const angularEslint = require('angular-eslint');
const angularModern = require('eslint-plugin-angular-modern');

module.exports = defineConfig({
  files: ['**/*.ts'],
  extends: [
    angularEslint.configs.tsRecommended,
    angularModern.configs.recommended,
    angularModern.configs.disableAngularEslintTsDuplicates, // ⬅️ AFTER other presets
  ],
}, {
  files: ['**/*.html'],
  extends: [
    angularEslint.configs.templateRecommended,
    angularModern.configs.disableAngularEslintTemplateDuplicates, // ⬅️ AFTER other presets
  ],
});
```

## With feature presets

If the project is only using some feature presets of this plugin, the redundant `angular-eslint` rules must be disabled manually, according to the presets used.

If the project is just using `angular-eslint` recommended preset:

```javascript
defineConfig({
  files: ['**/*.ts'],
  rules: {
    // When already using `signals` or `recommended` presets:
    '@angular-eslint/contextual-lifecycle': 'off',
    '@angular-eslint/no-empty-lifecycle-method': 'off',
    '@angular-eslint/prefer-on-push-component-change-detection': 'off',
    '@angular-eslint/use-lifecycle-interface': 'off',
    // When already using `dependencyInjection` or `recommended` presets:
    '@angular-eslint/prefer-inject': 'off',
    // When already using `standalone` or `recommended` presets:
    '@angular-eslint/prefer-standalone': 'off',
  },
}, {
  files: ['**/*.html'],
  rules: {
    // When already using `signals` or `recommended` presets:
    '@angular-eslint/template/no-negated-async': 'off',
  },
})
```

If the project is using other `angular-eslint` rules, the whole list:

```javascript
{
  files: ['**/*.ts'],
  rules: {
    // When already using `signals` or `recommended` presets:
    '@angular-eslint/contextual-decorator': 'off',
    '@angular-eslint/contextual-lifecycle': 'off',
    '@angular-eslint/no-async-lifecycle-method': 'off',
    '@angular-eslint/no-attribute-decorator': 'off',
    '@angular-eslint/no-empty-lifecycle-method': 'off',
    '@angular-eslint/no-lifecycle-call': 'off',
    '@angular-eslint/prefer-on-push-component-change-detection': 'off',
    '@angular-eslint/prefer-output-emitter-ref': 'off',
    '@angular-eslint/prefer-signals': 'off',
    '@angular-eslint/require-lifecycle-on-prototype': 'off',
    '@angular-eslint/sort-lifecycle-methods': 'off',
    '@angular-eslint/use-lifecycle-interface': 'off',
    // When already using `dependencyInjection` or `recommended` presets:
    '@angular-eslint/prefer-service-decorator': 'off',
    '@angular-eslint/prefer-inject': 'off',
    '@angular-eslint/use-injectable-provided-in': 'off',
    // When already using `standalone` or `recommended` presets:
    '@angular-eslint/prefer-standalone': 'off',
    // When already using `injectionContext` or `recommended` presets:
    '@angular-eslint/no-implicit-take-until-destroyed': 'off',
    // When already using `hostBindings` or `recommended` presets:
    '@angular-eslint/prefer-host-metadata-property': 'off',
  },
}, {
  files: ['**/*.html'],
  rules: {
    // When already using `signals` or `recommended` presets:
    '@angular-eslint/template/no-negated-async': 'off',
    '@angular-eslint/template/prefer-let-for-async-pipe': 'off',
    // When already using `stylingBindings` or `recommended` presets:
    '@angular-eslint/template/prefer-class-binding': 'off',
    '@angular-eslint/template/prefer-style-binding': 'off',
  },
}
```

> [!NOTE]
> List up to date with Angular ESLint v22.8.

[Back to README](../README.md)
