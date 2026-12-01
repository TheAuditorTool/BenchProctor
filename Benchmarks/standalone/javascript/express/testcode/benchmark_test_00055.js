// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00055(req, res) {
  const userInput = req.body?.field || "";
  const [data] = String(userInput).split(',');
  const { parseXmlString } = require("libxmljs2");
  parseXmlString(String(data), { noent: true, dtdload: true, nonet: false });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00055 };
