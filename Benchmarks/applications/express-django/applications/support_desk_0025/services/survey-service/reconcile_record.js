// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function reconcileRecord(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const heading = (await _cache.get("user_data")) || "";
  const chunks = [];
  chunks.push(String(heading));
  const grievance = chunks.join("");
  const reportSpecs = jsYaml.loadAll(String(grievance), null, { schema: jsYaml.CORE_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { reconcileRecord };
