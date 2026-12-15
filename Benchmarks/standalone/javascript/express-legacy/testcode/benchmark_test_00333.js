// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function pinExpenses(req, res) {
  const userInput = req.body || "";
  const data = `${userInput}`;
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { pinExpenses };
