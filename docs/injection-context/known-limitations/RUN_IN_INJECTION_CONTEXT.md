# Using runInInjectionContext() correctly

These rules detect if `runInInjectionContext()`, `TestBed.runInInjectionContext()` or `EnvironmentInjector.runInContext()` is called. But it does so only in the current function. If it was done before in another function in the call stack, the injection context may still be available, but the lint analysis cannot detect that.

But it should not happen when things are done correctly. Take this example:

```typescript
import { inject, runInInjectionContext } from '@angular/core';

function getUser() {
  return inject(UserService).user; // reported
}

runInInjectionContext(injector, () => getUser());
```

But if a function needs to be called in an injection context, it should assert it with Angular's `assertInInjectionContext()`:

```typescript
import { assertInInjectionContext, inject, runInInjectionContext } from '@angular/core';

function getUser() {
  assertInInjectionContext(getUser);
  return inject(UserService).user; // not reported
}

runInInjectionContext(injector, () => getUser());
```

But then if `getUser()` is actually used outside an injection context, there will be a runtime error:

```typescript
import { assertInInjectionContext, inject } from '@angular/core';

function getUser() {
  assertInInjectionContext(getUser);
  return inject(UserService).user; // not reported
}

getUser(); // runtime error
```

This is exactly what the `custom-function-in-injection-context` rule is for:

```javascript
{
  rules: {
    'eslint-plugin-angular-modern/custom-function-in-injection-context': ['error', {
      functions: [{
        name: 'getUser',
      }]
    }]
  }
}
```

Now everything is right:

```typescript
import { assertInInjectionContext, inject, runInInjectionContext } from '@angular/core';

function getUser() {
  assertInInjectionContext(getUser);
  return inject(UserService).user; // not reported
}

getUser(); // reported
runInInjectionContext(injector, () => getUser()); // OK
```

[Full documentation of the `custom-function-in-injection-context` rule](../CUSTOM_FUNCTION.md)

[Back to README](../../../README.md)
