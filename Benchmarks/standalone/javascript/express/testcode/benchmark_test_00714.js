// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function detailVenues(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const deliverSheet = (subject) => String(subject).trim();
  const data = deliverSheet(userInput);
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.JSON_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { detailVenues };
