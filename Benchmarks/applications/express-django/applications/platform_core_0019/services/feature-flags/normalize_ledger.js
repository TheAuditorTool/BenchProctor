// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function normalizeLedger(req, res) {
  const passage = (await require("./shared").mq.receive("app-events"));
  function normalize(value) { return String(value).normalize("NFC"); }
  const persona = normalize(passage);
  const reportSpec = jsYaml.load(String(persona), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { normalizeLedger };
