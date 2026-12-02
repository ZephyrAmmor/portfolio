const lightColors = {
  ink: "#18181b",
  muted: "#71717a",
  string: "#15803d",
  number: "#b45309",
  function: "#2563eb",
  type: "#7c3aed",
  builtin: "#0e7490",
  attribute: "#a16207",
};

const darkColors = {
  ink: "#f4f4f5",
  muted: "#a1a1aa",
  string: "#86efac",
  number: "#fdba74",
  function: "#93c5fd",
  type: "#c4b5fd",
  builtin: "#67e8f9",
  attribute: "#fde68a",
};

function portfolioTheme(
  name: string,
  type: "light" | "dark",
  background: string,
  colors: typeof lightColors,
) {
  return {
    name,
    type,
    colors: {
      "editor.background": background,
      "editor.foreground": colors.ink,
    },
    tokenColors: [
      { settings: { foreground: colors.ink } },
      {
        scope: [
          "comment",
          "punctuation.definition.comment",
          "string.quoted.docstring",
        ],
        settings: { foreground: colors.muted, fontStyle: "italic" },
      },
      {
        scope: [
          "keyword",
          "storage",
          "storage.modifier",
          "keyword.control",
          "keyword.operator",
        ],
        settings: { foreground: colors.ink, fontStyle: "bold" },
      },
      {
        scope: [
          "entity.name.function",
          "entity.name.method",
          "support.function",
          "meta.function-call",
        ],
        settings: { foreground: colors.function },
      },
      {
        scope: [
          "entity.name.type",
          "entity.name.class",
          "entity.name.interface",
          "support.type",
          "storage.type",
        ],
        settings: { foreground: colors.type },
      },
      { scope: ["string"], settings: { foreground: colors.string } },
      {
        scope: ["constant.numeric", "constant.language", "constant.character"],
        settings: { foreground: colors.number },
      },
      {
        scope: ["support.constant", "support.type.primitive"],
        settings: { foreground: colors.builtin },
      },
      {
        scope: [
          "entity.other.attribute-name",
          "variable.other.property",
          "variable.parameter",
        ],
        settings: { foreground: colors.attribute },
      },
      {
        scope: ["punctuation", "meta.brace"],
        settings: { foreground: colors.muted },
      },
    ],
  };
}

export const codeThemes = {
  light: portfolioTheme("portfolio-light", "light", "#f4f4f5", lightColors),
  dark: portfolioTheme("portfolio-dark", "dark", "#141416", darkColors),
};
