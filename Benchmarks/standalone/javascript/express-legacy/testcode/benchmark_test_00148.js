// SPDX-License-Identifier: Apache-2.0
const libxmljs = require("libxmljs");

async function BenchmarkTest00148(req, res) {
  const userInput = req.body.multipart_field || "";
  await libxmljs.parseXmlAsync(String(userInput), { replaceEntities: false });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00148 };
