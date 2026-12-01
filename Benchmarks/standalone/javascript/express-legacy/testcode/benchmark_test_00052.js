// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function BenchmarkTest00052(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  nodeSerialize.unserialize(userInput);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00052 };
