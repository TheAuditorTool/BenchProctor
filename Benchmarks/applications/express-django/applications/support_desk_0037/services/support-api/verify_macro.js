// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function verifyMacro(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const tagline = _requestDoc.value;
  const parts = [];
  for (const token of String(tagline).split(',')) { if (token !== '') { parts.push(token); } }
  const inquiry = parts.join(',');
  const reportSpecs = jsYaml.loadAll(String(inquiry), null, { schema: jsYaml.JSON_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { verifyMacro };
