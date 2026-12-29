import type { RuleDefinition } from "@eslint/core";
import type { TSESTree } from "@typescript-eslint/utils";
import { addAngularClassDecoratorImport, angularClassDecoratorImportSelector, isInImportedAngularClass, type AngularClassDecoratorImports } from "../../utils/angular-class-decorator.js";

export const ruleName = "no-directive-writable-property";
const messageId = "noDirectiveWritableProperty";

export const ruleDefinition: RuleDefinition = {
  meta: {
    type: "problem",
    messages: {
      [messageId]: `Properties of components and directives should be readonly, as in a zoneless application, mutating them will not update the UI anymore. Use signals instead, or exceptionnaly a native \`#\` private property for non-reactive class-only state.`,
    },
    docs: {
      description: `Checks that properties of components and directives are readonly.`,
      url: 'https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/signals/NO_DIRECTIVE_WRITABLE_PROPERTY.md',
      recommended: true,
    },
    schema: [],
  },
  create(context) {
    const angularDecorators: AngularClassDecoratorImports = new Map();

    return {
      [angularClassDecoratorImportSelector](node: TSESTree.ImportSpecifier) {
        addAngularClassDecoratorImport(angularDecorators, node);
      },
      /* React to: explicit `public` properties, explicit `protected` properties, implicit public properties which are not `#private` */
      "PropertyDefinition[key.type!='PrivateIdentifier'][readonly!=true]"(node: TSESTree.MethodDefinition) {
        if (isInImportedAngularClass(node, angularDecorators, ["Component", "Directive"])) {
          context.report({
            node,
            messageId,
          });
        }
      },
    };
  },
};
