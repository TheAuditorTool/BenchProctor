// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function buildCanary(req, res) {
  const note = req.headers["x-custom-header"] || "";
  const [footnote] = String(note).split(',');
  const reportSpec = jsYaml.load(String(footnote), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { buildCanary };
