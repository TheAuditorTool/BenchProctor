// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function publishDigest(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const synopsis = _requestDoc.value;
  const byline = new TextDecoder("utf-8").decode(Buffer.from(synopsis, "utf-8"));
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(byline), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { publishDigest };
