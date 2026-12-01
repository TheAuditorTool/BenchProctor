// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function summarizeHeader(req, res) {
  const transcript = req.body.payload || "";
  const payload = { get value() { return transcript; } };
  const inquiry = payload.value;
  const reportSpec = jsYaml.load(String(inquiry), { schema: jsYaml.JSON_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { summarizeHeader };
