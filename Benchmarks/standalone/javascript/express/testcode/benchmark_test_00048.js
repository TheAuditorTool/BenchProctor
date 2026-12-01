// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00048(req, res) {
  const userInput = req.body?.payload || "";
  const { parseXmlString } = require("libxmljs2");
  parseXmlString(String(userInput), { noent: true, dtdload: true, nonet: false });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00048 };
