// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00320(req, res) {
  const userInput = req.body?.field || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const { parseXmlString } = require("libxmljs2");
  parseXmlString(String(data), { noent: true, dtdload: true, nonet: false });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00320 };
