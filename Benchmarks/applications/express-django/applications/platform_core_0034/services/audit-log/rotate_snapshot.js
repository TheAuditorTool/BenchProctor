// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function rotateSnapshot(req, res) {
  const subtitle = req.headers["x-forwarded-host"] || "";
  const parts = [];
  for (const token of String(subtitle).split(',')) { if (token !== '') { parts.push(token); } }
  const handshake = parts.join(',');
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(handshake), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { rotateSnapshot };
