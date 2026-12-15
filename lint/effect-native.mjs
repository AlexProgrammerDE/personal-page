// Oxlint JS plugin: control flow that bypasses Effect's typed errors.
// Oxlint has no `no-restricted-syntax`, and eslint-plugin-functional needs the TypeScript JS API,
// which TypeScript 7 no longer ships. These two syntax rules need no type information.
const rule = (description, message) => ({
  meta: {
    type: "problem",
    docs: { description },
    messages: { forbidden: message },
    schema: [],
  },
});

export default {
  meta: { name: "effect-native" },
  rules: {
    "no-throw": {
      ...rule(
        "Disallow throw statements",
        "Fail with a tagged error (Effect.fail, Schema.TaggedError) instead of throwing.",
      ),
      create: (context) => ({
        ThrowStatement: (node) =>
          context.report({ node, messageId: "forbidden" }),
      }),
    },
    "no-try": {
      ...rule(
        "Disallow try statements",
        "Use Effect.try, Effect.tryPromise or Effect.ensuring instead of try/catch/finally.",
      ),
      create: (context) => ({
        TryStatement: (node) =>
          context.report({ node, messageId: "forbidden" }),
      }),
    },
  },
};
