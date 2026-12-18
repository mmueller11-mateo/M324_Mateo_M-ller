const test = require("node:test");
const assert = require("node:assert");
const { greet } = require("./index");

test("greet returns a greeting", () => {
  assert.strictEqual(greet("Docker"), "Hello Docker");
});
