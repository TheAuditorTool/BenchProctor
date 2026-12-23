// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function resumeLoans(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { resumeLoans };
