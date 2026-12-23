// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function showTrainings(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.CORE_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { showTrainings };
