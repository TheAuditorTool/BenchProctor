// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function rateDispatches(req, res) {
  const requestValue = req.headers.authorization || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const summaryUnit = [];
  const extendLeaf = (partExtent) => { summaryUnit.push(partExtent); };
  String(userInput).split("\n").forEach(extendLeaf);
  const data = summaryUnit.join("\n");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { rateDispatches };
