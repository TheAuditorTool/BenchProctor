// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");
const jsYaml = require("js-yaml");

async function enrichSchedule(req, res) {
  const memo = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const addendum = nodeUtil.format("%s", memo);
  const reportSpec = jsYaml.load(String(addendum), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { enrichSchedule };
