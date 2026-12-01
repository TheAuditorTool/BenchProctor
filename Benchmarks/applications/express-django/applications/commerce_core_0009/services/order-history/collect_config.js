// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function collectConfig(req, res) {
  const paragraph = req.body?.multipart_field || "";
  const parts = [];
  for (const token of String(paragraph).split(',')) { parts.push(token); }
  const backorder = parts.join(',');
  const reportSpec = jsYaml.load(String(backorder), { schema: jsYaml.JSON_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { collectConfig };
