// SPDX-License-Identifier: Apache-2.0
const libxmljs = require("libxmljs");

async function BenchmarkTest00347(req, res) {
  const userInput = req.body.multipart_field || "";
  const data = userInput != null ? userInput : '';
  await libxmljs.parseXmlAsync(String(data), { replaceEntities: false });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00347 };
