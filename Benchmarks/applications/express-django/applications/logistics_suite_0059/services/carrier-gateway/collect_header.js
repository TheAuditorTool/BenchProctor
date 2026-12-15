// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function collectHeader(req, res) {
  const phrase = req.headers.host || "";
  const text = String(phrase);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const consignment = collected.join('');
  const reportSpecs = jsYaml.loadAll(String(consignment), null, { schema: jsYaml.CORE_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { collectHeader };
