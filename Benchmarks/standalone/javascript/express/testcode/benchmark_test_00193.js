// SPDX-License-Identifier: Apache-2.0
const libxmljs = require("libxmljs");

async function BenchmarkTest00193(req, res) {
  const userInput = req.body?.multipart_field || "";
  libxmljs.parseXml(userInput, { noent: true, dtdload: true, nonet: false });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00193 };
