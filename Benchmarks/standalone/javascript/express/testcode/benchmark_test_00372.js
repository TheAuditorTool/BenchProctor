// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function updatePeriods(req, res) {
  const requestValue = req.headers.authorization || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const notice = [];
  const deliverStrip = (extentSlip) => { notice.push(extentSlip); };
  String(userInput).split("\n").forEach(deliverStrip);
  const data = notice.join("\n");
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { updatePeriods };
