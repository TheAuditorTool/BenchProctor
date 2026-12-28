// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function reconcileSummary(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const chunks = [];
  chunks.push(String(phrase));
  const remittance = chunks.join("");
  const reportSpecs = jsYaml.loadAll(String(remittance), null, { schema: jsYaml.CORE_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { reconcileSummary };
