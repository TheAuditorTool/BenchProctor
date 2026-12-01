// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const jsYaml = require("js-yaml");

async function renderRoster(req, res) {
  const citation = req.query.id || "";
  const grievance = nodeUtil.format("%s", citation);
  const reportSpec = jsYaml.load(String(grievance), { schema: jsYaml.JSON_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { renderRoster };
