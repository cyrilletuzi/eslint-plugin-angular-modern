# Changelog

## 2.0.1 (2026-12-29)

Fix a type error in CommonJS ESLint configurations with `@ts-check`: "Property `configs` does not exist".

## 2.0.0 (2026-12-29)

**Breaking changes:**
- the package is now in ESM format. No configuration change is required: both `import` and `require()` still work, but `require()` in a CommonJS ESLint configuration now needs Node.js ^20.19, ^22.12 or >= 24 (already required by Angular >= 20)
- ESLint 8 is no longer supported, the minimum version is now ESLint 9

## 1.15.0 (2026-12-08)

New presets to disable `angular-eslint` rules which are redundant with the `recommended` preset (see the [Angular ESLint guide](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/ANGULAR_ESLINT.md)), for ESLint only:
- `disableAngularEslintTsDuplicates`: for TypeScript files
- `disableAngularEslintTemplateDuplicates`: for HTML templates

## 1.14.0 (2026-12-08)

New presets to disable rules which are already covered by other tools (see the [optimization guide](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/OPTIMIZATION.md)), for both ESLint and Oxlint:
- `disableNoDeprecatedDuplicates`: when the `no-deprecated` lint rule is already enabled
- `disableStrictStandaloneDuplicates`: when the `strictStandalone` Angular compiler option is already enabled

## 1.13.0 (2026-11-21)

Injection context rules:
- fewer false positives when the call is nested in another expression or block, for example `obs.pipe(takeUntilDestroyed())` in `runInInjectionContext()`, or `const auth = inject(Auth);` in a guard or a route function
- now report calls in any nested function, not only in callbacks, for example `readonly goHome = () => inject(Router).navigate(['/']);` (see the [known limitation](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/injection-context/known-limitations/CALLBACKS.md))
- now report calls after any `await`, not only after an `await` statement in the same block
- options in a local `const` are now checked, for example `const options = { initialValue: 0 }; toSignal(obs, options);` outside of an injection context is now reported (other variables, like imports or parameters, are still supposed to contain the `injector`, see the [known limitation](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/injection-context/known-limitations/INJECTOR_IN_VARIABLE.md))

Fewer false positives in all rules checking a property or method name: a computed key with a variable is no longer mistaken for the property with the same name, for example `@Component({ [standalone]: false })`, `{ provide: A, [deps]: [B] }` or `[ngOnInit]() {}`.

## 1.12.0 (2026-11-21)

Rules now check that the Angular APIs really come from Angular imports:
- no more false positives on APIs with the same names from other libraries (for example NestJS `@Injectable()` and constructor injection, Vitest `inject()`), or on unrelated local code with the same names
- aliased imports are now reported too (for example `import { Input as NgInput } from '@angular/core'`)

Rules now also report:
- `no-browsertestingmodule`: reports `BrowserDynamicTestingModule`
- `no-zonejs-import`: reports `zone.js` sub-entry points like `zone.js/testing`
- `no-http-reportprogress` and `no-http-reportuploadprogress`: report the options in `new HttpRequest()`
- `no-subscribe-in-component-constructor`: reports `.subscribe()` in components field initializers
- injection context rules: reports calls in static fields
- `to-signal-in-injection-context`: reports `toSignal()` with `manualCleanup: false`
- `signal-form-in-injection-context`: reports `form(model, schema, options)` without `injector` when the schema is a variable
- `no-ngzone-testing`: reports `const { ngZone } = fixture`
- `no-material-modules`: reports Material modules without the `Mat` prefix, like `NativeDateModule` and the date adapters modules

Fewer false positives:
- quoted keys are now handled, for example `{ 'providedIn': 'platform' }`, and backticks too, for example ``providedIn: `platform` ``
- `no-subscribe-in-component-constructor`: `.subscribe` passed as a reference (not called) is no longer reported
- `no-detectchanges-testing`: `.detectChanges` passed as a reference (not called) is no longer reported
- injection context rules: `injector.runInContext()` and `getTestBed().runInInjectionContext()` are now recognized as injection contexts, like `TestBed.runInInjectionContext()`
- injection context rules: calls in fields of abstract classes and in auto-accessors (`accessor user = inject(User)`) are no longer reported
- `no-ngzone-testing`: `this.ngZone` is no longer reported
- `no-detectchanges-testing`: `detectChanges()` in pipes is no longer reported

Linting is also faster, especially on large files.

## 1.11.0 (2026-11-18)

New `nativeAnimations` preset (included in `recommended`) with the following new rules:
- [no-component-animations](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/native-animations/NO_COMPONENT_ANIMATIONS.md)
- [no-animations-import](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/native-animations/NO_ANIMATIONS_IMPORT.md)
- [no-platformbrowser-animations-import](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/native-animations/NO_PLATFORMBROWSER_ANIMATIONS_IMPORT.md)

New rule in the `fetchHttp` and `recommended` presets:
- [no-withjsonpsupport](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/fetch-http/NO_WITHJSONPSUPPORT.md)

Previously, some rules were not enabled by default because they were already reported by another rule or by a compiler option. But these alternatives have a cost: `@typescript-eslint/no-deprecated` requires typed linting, which is not enabled in many projects; and `strictStandalone` is also not enabled in many projects, and is all or nothing, which does not allow a gradual migration. Given the performance impact of these rules is negligible, for simplicity and for this plugin to be self-sufficient, they are now enabled by default.

Rules now in the `standalone` and `recommended` presets:
- [no-ngmodule-component](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_NGMODULE_COMPONENT.md)
- [no-ngmodule-directive](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_NGMODULE_DIRECTIVE.md)
- [no-ngmodule-pipe](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_NGMODULE_PIPE.md)
- [no-platformbrowserdynamic](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_PLATFORMBROWSERDYNAMIC.md)
- [no-routertestingmodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_ROUTERTESTINGMODULE.md)
- [no-httpclientmodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_HTTPCLIENTMODULE.md)
- [no-httpclientjsonpmodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_HTTPCLIENTJSONPMODULE.md)
- [no-httpclientxsrfmodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_HTTPCLIENTXSRFMODULE.md)
- [no-httpclienttestingmodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_HTTPCLIENTTESTINGMODULE.md)
- [no-browseranimationsmodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_BROWSERANIMATIONSMODULE.md)
- [no-noopanimationsmodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_NOOPANIMATIONSMODULE.md)

Rule now in the `functional` and `recommended` presets:
- [no-canload-class](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/functional/NO_CANLOAD_CLASS.md)

## 1.10.0 (2026-11-17)

- Remove direct dependencies to `typescript-eslint` and `eslint`, mainly to avoid being impacted by their security issues
- Support for Oxlint, with JSON presets

## 1.9.0 (2026-09-15)

New rule in `injectionContext` and `recommended` presets:
- [httpresource-in-injection-context](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/injection-context/HTTPRESOURCE.md)

## 1.8.0 (2026-08-24)

Angular 22.2 now allows TypeScript `private` properties in templates. As a consequence, `no-directive-accessor` and `no-directive-writable-property` rules have been updated to also report TypeScript `private` properties and getters/setters not marked as readonly in components and directives. It should be rare, but for non-reactive class-only state, use native private properties with `#`.

## 1.7.0 (2026-08-20)

New `standalone` related rules not in the preset:
- [no-cdk-modules](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_CDK_MODULES.md)
- [no-ionicmodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_IONICMODULE.md)

## 1.6.1 (2026-08-18)

Note: v1.6.0 release was broken, please use v1.6.1.

New `fetchHttp` preset (included in `recommended`) with the following new rules:
- [no-withxhr](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/fetch-http/NO_WITHXHR.md)
- [no-httpxhrbackend](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/fetch-http/NO_HTTPXHRBACKEND.md)
- [no-http-reportprogress](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/fetch-http/NO_HTTP_REPORTPROGRESS.md)
- [no-http-reportuploadprogress](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/fetch-http/NO_HTTP_REPORTUPLOADPROGRESS.md)

## 1.5.0 (2026-08-18)

New `functional` preset (included in `recommended`) with the following new rules:
- [no-canactivate-class](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/functional/NO_CANACTIVATE_CLASS.md)
- [no-canactivatechild-class](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/functional/NO_CANACTIVATECHILD_CLASS.md)
- [no-candeactivate-class](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/functional/NO_CANDEACTIVATE_CLASS.md)
- [no-canmatch-class](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/functional/NO_CANMATCH_CLASS.md)
- [no-resolve-class](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/functional/NO_RESOLVE_CLASS.md)
- [no-httpinterceptor-class](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/functional/NO_HTTPINTERCEPTOR_CLASS.md)
- [no-httpinterceptors-token](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/functional/NO_HTTPINTERCEPTORS_TOKEN.md)
- [no-withinterceptorsfromdi](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/functional/NO_WITHINTERCEPTORSFROMDI.md)

New related rules not in the preset:
- [no-canload-class](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/functional/NO_CANLOAD_CLASS.md)

## 1.4.0 (2026-08-17)

New `dependencyInjection` preset (included in `recommended`) with the following new rules:
- [no-constructor-injection](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/dependency-injection/NO_CONSTRUCTOR_INJECTION.md)
- [no-injectable-decorator](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/dependency-injection/NO_INJECTABLE_DECORATOR.md)
- [no-inject-decorator](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/dependency-injection/NO_INJECT_DECORATOR.md)
- [no-provider-deps](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/dependency-injection/NO_PROVIDER_DEPS.md)

## 1.3.0 (2026-08-15)

New `hostBindings` preset (included in `recommended`) with the following new rules:
- [no-hostbinding-decorator](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/host-bindings/NO_HOSTBINDING_DECORATOR.md)
- [no-hostlistener-decorator](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/host-bindings/NO_HOSTLISTENER_DECORATOR.md)

## 1.2.0 (2026-08-15)

New `stylingBindings` preset (included in `recommended`) with the following new rules:
- [no-ngclass](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/styling-bindings/NO_NGCLASS.md)
- [no-ngstyle](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/styling-bindings/NO_NGSTYLE.md)

New rule in `signals` and `recommended` presets:
- [no-attribute-decorator](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/signals/NO_ATTRIBUTE_DECORATOR.md)

## 1.1.0 (2026-08-13)

New `standalone` preset (included in `recommended`) with the following new rules:
- [no-ngmodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_NGMODULE.md)
- [no-createngmodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_CREATENGMODULE.md)
- [no-platformbrowser](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_PLATFORMBROWSER.md)
- [no-browsermodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_BROWSERMODULE.md)
- [no-browsertestingmodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_BROWSERTESTINGMODULE.md)
- [no-applicationmodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_APPLICATIONMODULE.md)
- [no-commonmodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_COMMONMODULE.md)
- [no-routermodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_ROUTERMODULE.md)
- [no-serviceworkermodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_SERVICEWORKERMODULE.md)
- [no-servermodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_SERVERMODULE.md)
- [no-withmodule-testing](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_WITHMODULE_TESTING.md)

New related rules not in the preset:
- [no-material-modules](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_MATERIAL_MODULES.md)
- [no-ngmodule-component](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_NGMODULE_COMPONENT.md)
- [no-ngmodule-directive](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_NGMODULE_DIRECTIVE.md)
- [no-ngmodule-pipe](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_NGMODULE_PIPE.md)
- [no-platformbrowserdynamic](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_PLATFORMBROWSERDYNAMIC.md)
- [no-routertestingmodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_ROUTERTESTINGMODULE.md)
- [no-httpclientmodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_HTTPCLIENTMODULE.md)
- [no-httpclientjsonpmodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_HTTPCLIENTJSONPMODULE.md)
- [no-httpclientxsrfmodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_HTTPCLIENTXSRFMODULE.md)
- [no-browseranimationsmodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_BROWSERANIMATIONSMODULE.md)
- [no-noopanimationsmodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_NOOPANIMATIONSMODULE.md)
- [no-httpclienttestingmodule](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_HTTPCLIENTTESTINGMODULE.md)

## 1.0.1 (2026-08-10)

Initial release with these rules:

From `angular-eslint-injection-context`:
- [inject-in-injection-context](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/injection-context/INJECT.md)
- [inject-async-in-injection-context](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/injection-context/INJECT_ASYNC.md)
- [effect-in-injection-context](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/injection-context/EFFECT.md)
- [after-every-render-in-injection-context](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/injection-context/AFTER_EVERY_RENDER.md)
- [after-next-render-in-injection-context](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/injection-context/AFTER_NEXT_RENDER.md)
- [after-render-effect-in-injection-context](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/injection-context/AFTER_RENDER_EFFECT.md)
- [signal-form-in-injection-context](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/injection-context/SIGNAL_FORM.md)
- [resource-in-injection-context](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/injection-context/RESOURCE.md)
- [rx-resource-in-injection-context](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/injection-context/RX_RESOURCE.md)
- [take-until-destroyed-in-injection-context](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/injection-context/TAKE_UNTIL_DESTROYED.md)
- [to-observable-in-injection-context](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/injection-context/TO_OBSERVABLE.md)
- [to-signal-in-injection-context](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/injection-context/TO_SIGNAL.md)
- [pending-until-event-in-injection-context](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/injection-context/PENDING_UNTIL_EVENT.md)
- [custom-function-in-injection-context](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/injection-context/CUSTOM_FUNCTION.md)

From `angular-eslint-zoneless`:
- [no-zonejs-import](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/zoneless/NO_ZONEJS_IMPORT.md)
- [no-providezonechangedetection](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/zoneless/NO_PROVIDEZONECHANGEDETECTION.md)
- [no-ngzone](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/zoneless/NO_NGZONE.md)
- [no-ngzone-testing](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/zoneless/NO_NGZONE_TESTING.md)
- [no-zonejs-testing-functions](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/zoneless/NO_ZONEJS_TESTING_FUNCTIONS.md)
- [no-directive-writable-property](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/signals/NO_DIRECTIVE_WRITABLE_PROPERTY.md)
- [no-directive-accessor](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/signals/NO_DIRECTIVE_ACCESSOR.md)
- [no-eager-change-detection](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/signals/NO_EAGER_CHANGE_DETECTION.md)
- [no-ngoninit](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/signals/NO_NGONINIT.md)
- [no-ngdocheck](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/signals/NO_NGDOCHECK.md)
- [no-ngonchanges](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/signals/NO_NGONCHANGES.md)
- [no-ngcontentviewinit](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/signals/NO_NGAFTERCONTENTINIT.md)
- [no-ngcontentviewchecked](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/signals/NO_NGAFTERCONTENTCHECKED.md)
- [no-ngafterviewinit](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/signals/NO_NGAFTERVIEWINIT.md)
- [no-ngafterviewchecked](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/signals/NO_NGAFTERVIEWCHECKED.md)
- [no-ngondestroy](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/signals/NO_NGONDESTROY.md)
- [no-input-decorator](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/signals/NO_INPUT_DECORATOR.md)
- [no-output-decorator](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/signals/NO_OUTPUT_DECORATOR.md)
- [no-content-decorator](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/signals/NO_CONTENT_DECORATOR.md)
- [no-view-decorator](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/signals/NO_VIEW_DECORATOR.md)
- [no-asyncpipe](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/signals/NO_ASYNCPIPE.md)
- [no-reactive-forms](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/signals/NO_REACTIVE_FORMS.md)
- [no-detectchanges-testing](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/signals/NO_DETECTCHANGES_TESTING.md)
- [no-changedetectorref](https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/signals/NO_CHANGEDETECTORREF.md) (now in the recommended preset)
