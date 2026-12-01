// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function normalizeLedger(req, res) {
  const citation = (await require("./shared").mq.receive("app-events"));
  const [backorder] = String(citation).split(',');
  const reportSpec = jsYaml.load(String(backorder), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { normalizeLedger };
