// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function summarizePartners(req, res) {
  const userInput = req.headers.accept || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.JSON_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { summarizePartners };
