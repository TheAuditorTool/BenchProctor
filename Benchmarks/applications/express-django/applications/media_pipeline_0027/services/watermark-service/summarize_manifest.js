// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function summarizeManifest(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const subject = _requestDoc.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(subject).split("\n").forEach(collect);
  const montage = lines.join("\n");
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(montage), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { summarizeManifest };
