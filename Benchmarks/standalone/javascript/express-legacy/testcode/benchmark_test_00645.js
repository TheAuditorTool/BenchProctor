// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function summarizePartners(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = (app) => {
  app.route("/partners/summarize").post((req, res, next) => summarizePartners(req, res).catch(next));
};
