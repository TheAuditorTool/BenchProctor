// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const jsYaml = require("js-yaml");

async function normalizeRecord(req, res) {
  const tagline = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const fields = new Map([["value", String(tagline)]]);
  const gauge = fields.get("value") ?? "";
  const reportSpecs = jsYaml.loadAll(String(gauge), null, { schema: jsYaml.JSON_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { normalizeRecord };
