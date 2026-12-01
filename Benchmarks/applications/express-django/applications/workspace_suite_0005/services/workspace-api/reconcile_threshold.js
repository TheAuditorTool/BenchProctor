// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function reconcileThreshold(req, res) {
  const citation = req.cookies.session_token || "";
  const snippet = Buffer.from(citation, "base64").toString();
  const reportSpec = jsYaml.load(String(snippet), { schema: jsYaml.JSON_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { reconcileThreshold };
