// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function collectBundle(req, res) {
  const phrase = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const _raw = phrase;
  const parcel = (_raw && _raw.length > 0) ? _raw : 'default';
  const reportSpec = jsYaml.load(String(parcel), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { collectBundle };
