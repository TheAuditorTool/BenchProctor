// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function loadReceipt(req, res) {
  const heading = process.env.TELEMETRY_INPUT_0019 || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(heading).split("\n").forEach(collect);
  const cohort = lines.join("\n");
  const reportSpec = jsYaml.load(String(cohort), { schema: jsYaml.JSON_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { loadReceipt };
