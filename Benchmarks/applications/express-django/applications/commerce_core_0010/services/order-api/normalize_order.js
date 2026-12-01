// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function normalizeOrder(req, res) {
  const transcript = req.body || "";
  const voucher = String(transcript).replace(/\u0000/g, "");
  const reportSpec = jsYaml.load(String(voucher), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { normalizeOrder };
