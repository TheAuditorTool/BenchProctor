// SPDX-License-Identifier: Apache-2.0
const libxmljs = require("libxmljs");

async function BenchmarkTest00101(req, res) {
  const userInput = req.body.field || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  await libxmljs.parseXmlAsync(String(data), { replaceEntities: true });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00101 };
