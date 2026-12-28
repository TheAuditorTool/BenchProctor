// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function cancelReviews(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const extent = [];
  const resolveRecord = (detailPart) => { extent.push(detailPart); };
  String(userInput).split("\n").forEach(resolveRecord);
  const data = extent.join("\n");
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { cancelReviews };
