// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const jsYaml = require("js-yaml");

async function exportSchedule(req, res) {
  const note = req.body || "";
  const byline = nodeUtil.format("%s", note);
  const reportSpec = jsYaml.load(String(byline), { schema: jsYaml.JSON_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { exportSchedule };
