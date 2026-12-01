// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function BenchmarkTest00328(req, res) {
  const userInput = req.body.field || "";
  nodeSerialize.unserialize(userInput);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00328 };
