// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function fetchRoster(req, res) {
  const phrase = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(phrase).split("\n").forEach(collect);
  const handshake = lines.join("\n");
  const reportSpecs = jsYaml.loadAll(String(handshake), null, { schema: jsYaml.JSON_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { fetchRoster };
