# signal-form-in-injection-context

Checks that signal `form()` is called inside an injection context, or that an explicit `Injector` is provided in the second or third argument, to avoid the `NG0203` runtime error.

## Documentation

- [`form()` API reference](https://angular.dev/api/forms/signals/form)
- [Signal forms guide](https://angular.dev/essentials/signal-forms#)
- [General injection context guide](https://angular.dev/guide/di/dependency-injection-context)
- [`NG0203` runtime error](https://angular.dev/errors/NG0203)

## Configuration

- in the `recommended` preset
- in the `injectionContext` preset
```javascript
{
  rules: {
    'eslint-plugin-angular-modern/signal-form-in-injection-context': 'error'
  }
}
```

> [!TIP]
> See the [README](../../README.md) for the global and presets configuration.

## ❌ Invalid

All the invalid cases are without an injector. See the valid cases below to see an example of how to provide an explicit `Injector`.

- in lifecycle methods, notably `ngOnInit`
```typescript
@Component()
export class ProductPage implements OnInit {
  readonly #formModel = signal({
    name: '',
  });

  ngOnInit(): void {
    form(this.#formModel);
  }
}
```

- in any methods other than the constructor
```typescript
@Component()
export class ProductEditPage {
  readonly #formModel = signal({
    name: '',
  });

  someMethod(): void {
    form(this.#formModel);
  }
}
```

- in callbacks
```typescript
@Component()
export class ProductPage implements OnInit {
  readonly #formModel = signal({
    name: '',
  });

  ngOnInit(): void {
    somePromise().then(() => {
      form(this.#formModel);
    }).catch(() => {});  
  }
}
```

> [!NOTE]
> The rule reports in any callback or nested function, even if it is run synchronously, see the [known limitation documentation](./known-limitations/CALLBACKS.md).

- after awaiting (which is equivalent to be in a `.then()` callback)
```typescript
@Component()
export class ProductEditPage {
  readonly #formModel = signal({
    name: '',
  });

  async someMethod(): Promise<void> {
    await somePromise();
    form(this.#formModel);
  }
}
```

- in non-Angular classes
```typescript
export class Product {
  readonly #formModel = signal({
    name: '',
  });

  constructor() {
    form(this.#formModel);
  }
}
```

- in standalone functions
```typescript
function someFunction(): void {
  const formModel = signal({
    name: '',
  });
  form(this.formModel);
} 
```

## ✅ Valid

- in constructors of components, directives, pipes and injectables/services
```typescript
@Component()
export class ProductsPage {
  readonly #formModel = signal({
    name: '',
  });

  constructor() {
    form(this.#formModel);
  }
}
```

- in property initializers of components, directives, pipes and injectables/services
```typescript
@Component()
export class ProductPage {
  readonly #formModel = signal({
    name: '',
  });
  protected readonly form = form(this.#formModel);
}
```

- when providing an explicit `Injector`
```typescript
@Component()
export class ProductPage implements OnInit {
  readonly #injector = inject(Injector);
  readonly #formModel = signal({
    name: '',
  });

  ngOnInit(): void {
    form(this.#formModel, { injector: this.#injector });
    // or
    form(this.#formModel, schema, { injector: this.#injector });
  }
}
```

> [!NOTE]
> Prefer a literal object as in this example. If the argument is a variable which is not a local `const` initialized with a literal object (an import, a parameter...), the lint rule will not check if `injector` is actually present, see the [known limitation documentation](./known-limitations/INJECTOR_IN_VARIABLE.md).

- in explicit injection context
```typescript
@Injectable({ providedIn: 'root' })
export class MyService {
  readonly #environmentInjector = inject(EnvironmentInjector);
  readonly #formModel = signal({
    name: '',
  });

  someMethod() {
    runInInjectionContext(this.#environmentInjector, () => {
      form(this.#formModel);
    });
  }
}
```

> [!TIP]
> The rule only detects `runInInjectionContext()`, `TestBed.runInInjectionContext()` or `EnvironmentInjector.runInContext()` in the current function, see the [correct `runInInjectionContext()` usage guide](./known-limitations/RUN_IN_INJECTION_CONTEXT.md).

- when asserted
```typescript
function customOperator(injector: Injector) {
  if (!injector) {
    assertInInjectionContext(customOperator);
  }
  const formModel = signal({
    name: '',
  });
  form(this.formModel, injector ? { injector } : undefined);
}
```

View the test files for all valid and invalid cases:
- [this rule's specific cases](../../tests/rules/injection-context/signal-form-in-injection-context.test.ts)
- [shared cases checking which special injection contexts are accepted by each rule](../../tests/rules/injection-context/injection-contexts.ts)
- [all injection context detection cases](../../tests/rules/injection-context/inject-in-injection-context.test.ts), shared by all injection context rules

[Back to README](../../README.md)
