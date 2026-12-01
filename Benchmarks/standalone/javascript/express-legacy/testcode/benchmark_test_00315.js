// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const nodeUtil = require("util");

async function BenchmarkTest00315(req, res) {
  const userInput = req.body.field || "";
  const data = nodeUtil.format("%s", userInput);
  http.get(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00315 };
