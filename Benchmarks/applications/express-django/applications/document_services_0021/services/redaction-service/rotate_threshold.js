// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function rotateThreshold(req, res) {
  const requestValue = req.headers.authorization || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const note = _requestDoc.value;
  const trim = (v) => String(v).trim();
  const dossier = trim(note);
  const reportSpecs = jsYaml.loadAll(String(dossier), null, { schema: jsYaml.JSON_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { rotateThreshold };
