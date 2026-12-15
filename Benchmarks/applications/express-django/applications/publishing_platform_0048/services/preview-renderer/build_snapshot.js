// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const jsYaml = require("js-yaml");

async function buildSnapshot(req, res) {
  const phrase = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const received = { value: String(phrase), receivedAt: Date.now() };
  const { value: addendum } = received;
  const reportSpecs = jsYaml.loadAll(String(addendum), null, { schema: jsYaml.CORE_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { buildSnapshot };
