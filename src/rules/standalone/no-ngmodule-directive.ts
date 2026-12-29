import type { RuleDefinition } from "@eslint/core";
import type { TSESTree } from "@typescript-eslint/utils";
import { getImportedDecorators } from "../../utils/angular-import.js";
import { getDecoratorProperty } from "../../utils/ast-decorator-property.js";

export const ruleName = "no-ngmodule-directive";
const messageId = "noNgmoduleDirective";

export const ruleDefinition: RuleDefinition = {
  meta: {
    type: "problem",
    messages: {
      [messageId]: `\`standalone: false\` creates a NgModule-based directive, use a standalone directive instead.`,
    },
    docs: {
      description: `Checks that \`standalone: false\` is not used in a directive.`,
      url: 'https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/docs/standalone/NO_NGMODULE_DIRECTIVE.md',
      recommended: true,
    },
    schema: [],
  },
  create(context) {
    return {
      "ImportDeclaration[source.value='@angular/core'] > ImportSpecifier[imported.name='Directive']"(importNode: TSESTree.ImportSpecifier) {
        /* Check the import source, but report at decorator sites */
        for (const node of getImportedDecorators(context, importNode)) {
          const standalone = getDecoratorProperty(node, "standalone");

          if (
            standalone?.value.type === "Literal" &&
            standalone.value.value === false
          ) {
            context.report({
              node: standalone,
              messageId,
            });
          }
        }
      },
    };
  },
};
