// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function BenchmarkTest00280(req, res) {
  const userInput = req.query.id || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  nodeSerialize.unserialize(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00280 };
