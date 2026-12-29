import { Linter } from "eslint";
import { existsSync, readdirSync } from "node:fs";
import { basename, join } from "node:path";
import { parser } from "typescript-eslint";
import { describe, expect, it } from "vitest";
import plugin from "../src/index.js";
import * as namedExports from "../src/index.js";

const rulesDirectory = join(process.cwd(), "src/rules");
const docsBaseUrl = "https://github.com/cyrilletuzi/eslint-plugin-angular-modern/blob/main/";
const pluginName: string = plugin.meta?.name ?? "";
const presets = plugin.configs as Record<string, Linter.Config>;
// Presets disabling Angular ESLint rules, instead of rules of this plugin
const isAngularEslintPreset = (presetName: string): boolean => presetName.startsWith("disableAngularEslint");
const ownPresets = Object.entries(presets).filter(([presetName]) => !isAngularEslintPreset(presetName));
const angularEslintPresets = Object.entries(presets).filter(([presetName]) => isAngularEslintPreset(presetName));

const ruleFiles: readonly string[] = readdirSync(rulesDirectory, { recursive: true, encoding: "utf8" })
  .filter((file) => file.endsWith(".ts"));

describe("plugin", () => {
  it("exposes the plugin properties as named exports, for the types of CommonJS configurations", () => {
    expect(namedExports.configs).toBe(plugin.configs);
    expect(namedExports.meta).toBe(plugin.meta);
    expect(namedExports.rules).toBe(plugin.rules);
  });

  it("has a name", () => {
    expect(pluginName).toBe("eslint-plugin-angular-modern");
  });

  it("registers every rule file", () => {
    expect(Object.keys(plugin.rules ?? {}).sort()).toEqual(ruleFiles.map((file) => basename(file, ".ts")).sort());
  });

  describe.each(ruleFiles)("rule %s", (file) => {
    it("is registered under its file name", async () => {
      const module = await import(join(rulesDirectory, file)) as { ruleName: string; };
      expect(module.ruleName).toBe(basename(file, ".ts"));
    });

    it("has an existing documentation", () => {
      const url = plugin.rules?.[basename(file, ".ts")]?.meta?.docs?.url ?? "";
      expect(url.startsWith(docsBaseUrl)).toBe(true);
      expect(existsSync(join(process.cwd(), url.slice(docsBaseUrl.length)))).toBe(true);
    });
  });
});

describe.each(ownPresets)("preset %s", (_presetName, preset) => {

  it("only enables existing rules", () => {
    const presetRules = Object.keys(preset.rules ?? {});
    expect(presetRules.length).toBeGreaterThan(0);
    for (const rule of presetRules) {
      expect(rule.startsWith(`${pluginName}/`)).toBe(true);
      expect(plugin.rules).toHaveProperty([rule.slice(pluginName.length + 1)]);
    }
  });
});

describe.each(angularEslintPresets)("preset %s", (_presetName, preset) => {

  it("only disables Angular ESLint rules", () => {
    const presetRules = Object.entries(preset.rules ?? {});
    expect(presetRules.length).toBeGreaterThan(0);
    for (const [rule, severity] of presetRules) {
      expect(rule.startsWith("@angular-eslint/")).toBe(true);
      expect(severity).toBe("off");
    }
  });
});

describe.each(Object.entries(presets))("preset %s", (_presetName, preset) => {

  it("can be used to lint", () => {
    const messages = new Linter().verify(`@NgModule() class A {}`, [
      { languageOptions: { parser } },
      preset,
    ]);
    expect(messages.every((message) => !message.fatal)).toBe(true);
  });
});

describe("recommended preset", () => {
  it("includes all other presets", () => {
    const recommendedRules = Object.keys(presets["recommended"]?.rules ?? {});
    for (const [presetName, preset] of ownPresets) {
      if (presetName !== "recommended") {
        expect(recommendedRules, presetName).toEqual(expect.arrayContaining(Object.keys(preset.rules ?? {})));
      }
    }
  });
});
