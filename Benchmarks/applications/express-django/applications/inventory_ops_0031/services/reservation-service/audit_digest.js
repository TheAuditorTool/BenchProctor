// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function auditDigest(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const summary = (await _cache.get("user_data")) || "";
  const [restock] = String(summary).split(',');
  const reportSpec = jsYaml.load(String(restock), { schema: jsYaml.JSON_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { auditDigest };
