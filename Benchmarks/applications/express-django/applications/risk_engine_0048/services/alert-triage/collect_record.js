// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function collectRecord(req, res) {
  const memo = req.cookies.session_token || "";
  const verdict = memo != null ? memo : '';
  const reportSpec = jsYaml.load(String(verdict), { schema: jsYaml.JSON_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { collectRecord };
