// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function rankInstallments(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const reportSpec = jsYaml.load(String(userInput), { schema: jsYaml.JSON_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { rankInstallments };
