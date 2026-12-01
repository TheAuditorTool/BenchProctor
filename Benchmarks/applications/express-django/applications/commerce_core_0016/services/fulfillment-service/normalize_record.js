// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function normalizeRecord(req, res) {
  const heading = req.query.id || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const voucher = normalize(heading);
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(voucher), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { normalizeRecord };
