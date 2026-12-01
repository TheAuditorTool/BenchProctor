// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function rotateProfile(req, res) {
  const snippet = process.env.SHIPPING_INPUT_0056 || "";
  const trim = (v) => String(v).trim();
  const parcel = trim(snippet);
  const reportSpec = jsYaml.load(String(parcel), { schema: jsYaml.JSON_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { rotateProfile };
