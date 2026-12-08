# @salutejs/eslint-config

ESLint configuration preset.

## Installation

```bash
npm install --save-dev @salutejs/eslint-config eslint
# or
yarn add --dev @salutejs/eslint-config eslint
# or
pnpm add -D @salutejs/eslint-config eslint
# or
bun add -D @salutejs/eslint-config eslint
```

## Requirements

- Node.js 18.x or higher
- ESLint 8.57.0 or higher, or 9.x
- TypeScript 4.8.4 - 5.7.x

## Included Plugins

- `@eslint/js` - Core ESLint rules
- `@typescript-eslint` - TypeScript support and rules
- `@next/eslint-plugin-next` - Next.js specific rules
- `eslint-plugin-react` - React core rules
- `eslint-plugin-react-hooks` - React Hooks and React Compiler diagnostics
- `eslint-plugin-react-perf` - React performance rules
- `eslint-plugin-jsx-a11y` - Accessibility rules
- `eslint-plugin-import` - ES6+ import/export rules
- `eslint-plugin-salute-react` - Custom Salute React rules
- `eslint-config-prettier` - Turns off ESLint rules that conflict with Prettier
- `eslint-plugin-cypress` - Cypress rules

## Usage

```js
// eslint.config.js
import {
  configBase,
  configNextJs,
  configReact,
  configReactCompiler,
  configCypress,
  createConfig,
  configPrettier,
  saluteRules,
} from "@salutejs/eslint-config";

/**
 * @type {import('typescript-eslint').ConfigArray}
 */
export default createConfig(
  configBase,
  configReact,
  configNextJs,
  configReactCompiler,
  configCypress,
  configPrettier, // always last
  {
    // always last
    rules: {
      ...saluteRules, // for backend and frontend code
      ...reactRules, // only for frontend
    },
  },
);
```

`createConfig` is an alias for `tseslint.config`, see [typescript-eslint#config](https://typescript-eslint.io/packages/typescript-eslint#config).

`configReactCompiler` uses the recommended rules from `eslint-plugin-react-hooks`. These rules check React code, including props and state mutations and state updates during render. They work without enabling React Compiler in the build.

The rules differ from the former `react-compiler/react-compiler` rule. For example, the new preset does not report an unused `"use no memo"` directive or a hook passed as a JSX prop such as `<Child hook={useFoo} />`. Existing `react-compiler/react-compiler` suppressions need to be updated to the relevant `react-hooks/*` rule.

> Do not use `configReactCompiler` and `configReactPerf` together. `configReactCompiler` is recommended.

### Customizing `configCypress`:

```js
createConfig({
  files: ["path-to-cypress-files/*"],
  extends: [configCypress],
});
```

### Customizing `rules`:

```js
import { saluteRules } from "@salutejs/eslint-config";

createConfig(
  // configs
  {
    rules: {
      ...saluteRules, // for backend and frontend code
      ...reactRules, // only for frontend
      "no-console": "off",
    },
  },
);
```

### Legacy Config (for ESLint < v8.57.0)

See [@eslint/compat](https://www.npmjs.com/package/@eslint/compat) package and [ESLint Compatibility Utilities blog post](https://eslint.org/blog/2024/05/eslint-compatibility-utilities).

## License

MIT
