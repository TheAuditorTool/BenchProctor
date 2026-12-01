// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const jsYaml = require("js-yaml");

async function publishDispute(req, res) {
  const note = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const ledger = nodeUtil.format("%s", note);
  const reportSpec = jsYaml.load(String(ledger), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { publishDispute };
