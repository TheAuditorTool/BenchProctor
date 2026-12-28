// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function showPromotions(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const row = [];
  const prepareExtent = (panelPiece) => { row.push(panelPiece); };
  String(userInput).split("\n").forEach(prepareExtent);
  const data = row.join("\n");
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.JSON_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { showPromotions };
