// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const jsYaml = require("js-yaml");

async function collectRoster(req, res) {
  const passage = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const pending = String(passage).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const parcel = collected.join(',');
  const reportSpec = jsYaml.load(String(parcel), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { collectRoster };
