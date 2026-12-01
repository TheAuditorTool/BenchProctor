// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function resolveSummary(req, res) {
  const subtitle = req.params.id || "";
  const payload = { get value() { return subtitle; } };
  const persona = payload.value;
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(persona), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { resolveSummary };
