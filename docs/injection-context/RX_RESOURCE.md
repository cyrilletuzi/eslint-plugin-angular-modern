# rx-resource-in-injection-context

Checks that `rxResource()` is called inside an injection context, or that an explicit `Injector` is provided in the first argument, to avoid the `NG0203` runtime error.

## Documentation

- [`rxResource()` API reference](https://angular.dev/api/core/rxjs-interop/rxResource)
- [RxJS interop guide](https://angular.dev/ecosystem/rxjs-interop)
- [General injection context guide](https://angular.dev/guide/di/dependency-injection-context)
- [`NG0203` runtime error](https://angular.dev/errors/NG0203)

## Configuration

- in the `recommended` preset
- in the `injectionContext` preset
```javascript
{
  rules: {
    'eslint-plugin-angular-modern/rx-resource-in-injection-context': 'error'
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
  ngOnInit(): void {
    rxResource({
      stream: () => getProduct(),
    });
  }
}
```

- in any methods other than the constructor
```typescript
@Component({
  template: `<form (submit)="save()"></form>`
})
export class ProductEditPage {
  save(): void {
    rxResource({
      stream: () => saveProduct(),
    });
  }
}
```

- in callbacks
```typescript
@Component()
export class ProductPage implements OnInit {
  ngOnInit(): void {
    somePromise().then(() => {
      rxResource({
        stream: () => getProduct(),
      });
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
  async save(): Promise<void> {
    await somePromise();
    rxResource({
      stream: () => getProduct(),
    });
  }
}
```

- in non-Angular classes
```typescript
export class Product {
  constructor() {
    rxResource({
      stream: () => getProduct(),
    });
  }
}
```

- in standalone functions
```typescript
function someFunction(): void {
  rxResource({
    stream: () => getProduct(),
  });
} 
```

## ✅ Valid

- in constructors of components, directives, pipes and injectables/services
```typescript
@Component()
export class ProductsPage {
  constructor() {
    rxResource({
      stream: () => getProduct(),
    });
  }
}
```

- in property initializers of components, directives, pipes and injectables/services
```typescript
@Component()
export class ProductPage {
  readonly productResourceRef = rxResource({
    stream: () => getProduct(),
  });
}
```

- when providing an explicit `Injector`
```typescript
@Component()
export class ProductPage implements OnInit {
  readonly #injector = inject(Injector);

  ngOnInit(): void {
    rxResource({
      stream: () => getProduct(),
      injector: this.#injector,
    });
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

  someMethod() {
    runInInjectionContext(this.#environmentInjector, () => {
      rxResource({
        stream: () => getProduct(),
      });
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
  rxResource({
    stream: () => getProduct(),
    ...(injector ? { injector } : {}),
  });
}
```

View the test files for all valid and invalid cases:
- [this rule's specific cases](../../tests/rules/injection-context/rx-resource-in-injection-context.test.ts)
- [shared cases checking which special injection contexts are accepted by each rule](../../tests/rules/injection-context/injection-contexts.ts)
- [all injection context detection cases](../../tests/rules/injection-context/inject-in-injection-context.test.ts), shared by all injection context rules

[Back to README](../../README.md)
