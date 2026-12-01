// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function BenchmarkTest00248(req, res) {
  const userInput = req.headers["user-agent"] || "";
  nodeSerialize.unserialize(userInput);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00248 };
