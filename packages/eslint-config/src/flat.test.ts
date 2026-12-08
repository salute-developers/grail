import { ESLint } from "eslint";
import { describe, expect, it } from "vitest";

import {
  configBase,
  configReact,
  configReactCompiler,
  reactRules,
} from "./flat.js";

const eslint = new ESLint({
  overrideConfigFile: true,
  overrideConfig: [
    ...configBase,
    ...configReact,
    ...configReactCompiler,
    { rules: reactRules },
  ],
});

async function lint(code: string) {
  const [result] = await eslint.lintText(code, { filePath: "fixture.tsx" });
  return result.messages;
}

describe("configReactCompiler", () => {
  it("reports mutations of component props", async () => {
    const messages = await lint(`
      function Component(props: { name: string }) {
        props.name = "changed";
        return <div>{props.name}</div>;
      }
    `);

    expect(messages).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          ruleId: "react-hooks/immutability",
          severity: 2,
        }),
      ]),
    );
  });

  it.each([
    ["directly", "setCount(count + 1);"],
    ["through an alias", "const update = setCount; update(count + 1);"],
    [
      "through a function",
      "function update() { setCount(count + 1); } update();",
    ],
  ])("reports setState during render %s", async (_name, update) => {
    const messages = await lint(`
      import { useState } from "react";
      function Component() {
        const [count, setCount] = useState(0);
        ${update}
        return <div>{count}</div>;
      }
    `);

    expect(messages).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          ruleId: "react-hooks/set-state-in-render",
          severity: 2,
        }),
      ]),
    );
  });

  it("allows state updates in event handlers", async () => {
    const messages = await lint(`
      import { useState } from "react";
      function Component() {
        const [count, setCount] = useState(0);
        return <button onClick={() => setCount(count + 1)}>{count}</button>;
      }
    `);

    expect(messages.map((message) => message.ruleId)).not.toContain(
      "react-hooks/set-state-in-render",
    );
  });

  it("keeps exhaustive dependencies as an error when reactRules are applied", async () => {
    const messages = await lint(`
      import { useEffect } from "react";
      function Component({ value }: { value: string }) {
        useEffect(() => { console.log(value); }, []);
        return <div>{value}</div>;
      }
    `);

    expect(messages).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          ruleId: "react-hooks/exhaustive-deps",
          severity: 2,
        }),
      ]),
    );
  });
});
