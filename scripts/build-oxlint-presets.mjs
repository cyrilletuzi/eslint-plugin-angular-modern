// Generates Oxlint JSON presets from the ESLint presets, so they cannot drift apart.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import plugin from "../dist/index.js";

const outputPath = join(import.meta.dirname, "..", "dist", "oxlint");

mkdirSync(outputPath, { recursive: true });

for (const [presetName, config] of Object.entries(plugin.configs)) {
  // No Oxlint version of Angular ESLint
  if (presetName.startsWith("disableAngularEslint")) {
    continue;
  }

  // Presets which only disable rules are used after another preset which already loads the plugin
  const preset = presetName.startsWith("disable")
    ? { rules: config.rules }
    : { jsPlugins: [plugin.meta.name], rules: config.rules };

  writeFileSync(join(outputPath, `${presetName}.json`), `${JSON.stringify(preset, null, 2)}\n`);
}
