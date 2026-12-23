// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function publishCharge(req, res) {
  const subtitle = req.body || "";
  const _raw = subtitle;
  const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
  const reportSpecs = jsYaml.loadAll(String(remittance), null, { schema: jsYaml.CORE_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { publishCharge };
