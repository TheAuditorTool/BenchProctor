// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function validateAsset(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const [rendition] = String(phrase).split(',');
  const reportSpec = jsYaml.load(String(rendition), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { validateAsset };
