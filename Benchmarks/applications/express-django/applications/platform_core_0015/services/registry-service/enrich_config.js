// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function enrichConfig(req, res) {
  const note = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const handshake = String(note).split(/[ \t]+/).join(" ");
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(handshake), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { enrichConfig };
