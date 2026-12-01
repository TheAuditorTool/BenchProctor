// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function reconcileSchedule(req, res) {
  const headline = req.headers["x-custom-header"] || "";
  const verdict = Buffer.from(headline, "hex").toString();
  const reportSpec = jsYaml.load(String(verdict), { schema: jsYaml.JSON_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { reconcileSchedule };
