
const test = require("node:test");
const assert = require("node:assert");

const { add, subtract } = require("./index");

test("addition should return the sum", () => {
    assert.strictEqual(add(10, 20), 30);
});

test("subtraction should return the difference", () => {
    assert.strictEqual(subtract(20, 10), 10);
});
