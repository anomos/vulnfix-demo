const test = require("node:test")
const assert = require("node:assert")
const parse = require("minimist")

test("reads a flag", () => assert.equal(parse(["--name", "a"]).name, "a"))
