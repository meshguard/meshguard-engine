import test from "node:test";
import assert from "node:assert/strict";
import { evaluate, matchesAction } from "../src/index.js";

test("matches action wildcards", () => {
  assert.equal(matchesAction("read:*", "read:ticket"), true);
  assert.equal(matchesAction("*:ticket", "read:ticket"), true);
  assert.equal(matchesAction("write:*", "read:ticket"), false);
});

test("evaluates first matching rule", () => {
  const policy = {
    spec: {
      defaultEffect: "deny",
      rules: [{ effect: "allow", actions: ["read:*"] }],
    },
  };

  assert.equal(evaluate(policy, "read:ticket").decision, "allow");
  assert.equal(evaluate(policy, "write:ticket").decision, "deny");
});

