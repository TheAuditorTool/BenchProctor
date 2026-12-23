// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const jsYaml = require("js-yaml");

async function resolveDigest(req, res) {
  const memo = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const _raw = memo;
  const subject = (_raw && _raw.length > 0) ? _raw : 'default';
  const reportSpecs = jsYaml.loadAll(String(subject), null, { schema: jsYaml.CORE_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { resolveDigest };
