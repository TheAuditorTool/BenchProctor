// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const jsYaml = require("js-yaml");

async function verifyReport(req, res) {
  const quotation = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const grievance = String(quotation).split(",").map((part) => part.trim()).join(",");
  const reportSpecs = jsYaml.loadAll(String(grievance), null, { schema: jsYaml.JSON_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { verifyReport };
