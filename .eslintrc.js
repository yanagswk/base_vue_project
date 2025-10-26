module.exports = {
  root: true,
  env: {
    node: true,
    browser: true,
    es2021: true,
  },
  parser: "vue-eslint-parser", // Vue ファイル用
  parserOptions: {
    parser: "@typescript-eslint/parser",
    ecmaVersion: 2021,
    sourceType: "module",
  },
  extends: [
    "eslint:recommended",                // JS 基本ルール
    "plugin:vue/vue3-recommended",       // Vue3 の推奨ルール
    "plugin:@typescript-eslint/recommended", // TS 基本ルール
    "plugin:prettier/recommended"        // Prettier と統合
  ],
  plugins: ["vue", "@typescript-eslint", "prettier"],
  rules: {
    "prettier/prettier": ["error", {
      singleQuote: true,
      semi: true,
      trailingComma: "es5",
    }],
    // 必要に応じてルール追加・変更可能
    "no-console": process.env.NODE_ENV === "production" ? "warn" : "off",
    "no-debugger": process.env.NODE_ENV === "production" ? "warn" : "off"
  },
};
