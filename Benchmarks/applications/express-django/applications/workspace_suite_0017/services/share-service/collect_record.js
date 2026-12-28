// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const jsYaml = require("js-yaml");

async function collectRecord(req, res) {
  const phrase = process.env.WORKSPACE_INPUT_0017 || "";
  const footnote = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", phrase);
  const reportSpec = jsYaml.load(String(footnote), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { collectRecord };
