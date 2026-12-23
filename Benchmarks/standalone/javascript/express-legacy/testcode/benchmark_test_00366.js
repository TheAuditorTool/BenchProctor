// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function mergeMemberships(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const stripColumn = new Map([["value", String(userInput)]]);
  const data = stripColumn.get("value") ?? "";
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { mergeMemberships };
