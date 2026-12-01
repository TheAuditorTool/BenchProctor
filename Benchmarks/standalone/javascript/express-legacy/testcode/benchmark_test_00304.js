// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00304(req, res) {
  const userInput = req.body.payload || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const { parseXmlString } = require("libxmljs2");
  parseXmlString(String(data), { noent: false, dtdload: false, nonet: true });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00304 };
