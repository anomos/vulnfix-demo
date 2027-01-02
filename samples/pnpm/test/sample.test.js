const test = require("node:test")
const assert = require("node:assert")
const axios = require("axios")

test("builds an address", () => assert.equal(axios.getUri({ url: "/a" }), "/a"))
