// Fails when the shadcn lint exception lists in .oxlintrc.json grow.
// The baseline may only go down. Lower it when you remove an exception.
import { Record as EffectRecord } from "effect";

import config from "../.oxlintrc.json" with { type: "jsonc" };
import { countApplyViolations } from "./count-apply-violations";

// Bun loads the stylesheet as text; `?raw` gives it a string type through vite/client.
// Import every stylesheet in src here so its @apply rules are counted.
import globals from "../src/styles/globals.css?raw" with { type: "text" };

const baseline = {
  overrideFiles: 0,
  contractAllowances: 0,
  arbitraryValueAllowances: 0,
  disabledRules: 0,
  applyArbitraryValues: 0,
  applyRawColors: 0,
};

const requiredRules = [
  "shadcn/no-restyle",
  "shadcn/no-raw-colors",
  "shadcn/no-arbitrary-values",
  "shadcn/no-inline-styles",
  "shadcn/no-unknown-classes",
  "shadcn/require-static-classes",
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function records(value: unknown): Record<string, unknown>[] {
  return Array.isArray(value) ? value.filter((item) => isRecord(item)) : [];
}

function listLength(value: unknown): number {
  return Array.isArray(value) ? value.length : 0;
}

function ruleOptions(entry: unknown): Record<string, unknown> {
  const options: unknown = Array.isArray(entry) ? entry[1] : undefined;
  return isRecord(options) ? options : {};
}

function ruleSeverity(entry: unknown): unknown {
  return Array.isArray(entry) ? entry[0] : entry;
}

const lintConfig: unknown = config;
const root = isRecord(lintConfig) ? lintConfig : {};
const rules = isRecord(root["rules"]) ? root["rules"] : {};
const restyle = ruleOptions(rules["shadcn/no-restyle"]);

const stylesheets: string[] = [globals];

const counts: typeof baseline = {
  overrideFiles: records(root["overrides"])
    .filter((override) =>
      EffectRecord.keys(
        isRecord(override["rules"]) ? override["rules"] : {},
      ).some((rule) => rule.startsWith("shadcn/")),
    )
    .reduce((total, override) => total + listLength(override["files"]), 0),
  // The default `allow: ["layout"]` is not an exception.
  contractAllowances:
    Math.max(0, listLength(restyle["allow"]) - 1) +
    records(restyle["contracts"]).reduce(
      (total, contract) =>
        total +
        listLength(contract["allow"]) -
        (contract["pattern"] === ".*" ? 1 : 0),
      0,
    ),
  arbitraryValueAllowances: listLength(
    ruleOptions(rules["shadcn/no-arbitrary-values"])["allow"],
  ),
  disabledRules: requiredRules.filter(
    (rule) => ruleSeverity(rules[rule]) !== "error",
  ).length,
  ...countApplyViolations(stylesheets),
};

const keys = [
  "overrideFiles",
  "contractAllowances",
  "arbitraryValueAllowances",
  "disabledRules",
  "applyArbitraryValues",
  "applyRawColors",
] as const;
const grown = keys.filter((key) => counts[key] > baseline[key]);
for (const key of grown) {
  process.stderr.write(
    `UI lint exceptions grew: ${key} is ${counts[key]}, baseline ${baseline[key]}. See AGENTS.md, UI lint policy.\n`,
  );
}
if (grown.length > 0) {
  process.exitCode = 1;
}
