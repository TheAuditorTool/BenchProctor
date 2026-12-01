// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function buildLedger(req, res) {
  const remark = process.env.BILLING_INPUT_0046 || "";
  const formData = Object.freeze({ payload: remark });
  const remittance = formData.payload;
  const reportSpec = jsYaml.load(String(remittance), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { buildLedger };
