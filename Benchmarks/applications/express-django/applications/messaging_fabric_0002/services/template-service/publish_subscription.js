// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function publishSubscription(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(phrase).split("\n").forEach(collect);
  const bulletin = lines.join("\n");
  const reportSpecs = jsYaml.loadAll(String(bulletin), null, { schema: jsYaml.JSON_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { publishSubscription };
