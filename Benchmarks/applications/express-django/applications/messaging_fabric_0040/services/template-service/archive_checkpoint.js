// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function archiveCheckpoint(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const preface = _requestDoc.value;
  const bulletin = String(preface).replace(/\u0000/g, "");
  const reportSpec = jsYaml.load(String(bulletin), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { archiveCheckpoint };
