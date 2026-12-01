// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00187(req, res) {
  const userInput = req.body || "";
  const data = String(userInput).slice(0, 200);
  const { parseXmlString } = require("libxmljs2");
  parseXmlString(String(data), { noent: true, dtdload: true, nonet: false });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00187 };
