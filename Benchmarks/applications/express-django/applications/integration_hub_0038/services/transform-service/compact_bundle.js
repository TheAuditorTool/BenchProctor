// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function compactBundle(req, res) {
  const passage = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(passage).split("\n").forEach(collect);
  const handshake = lines.join("\n");
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(handshake), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { compactBundle };
