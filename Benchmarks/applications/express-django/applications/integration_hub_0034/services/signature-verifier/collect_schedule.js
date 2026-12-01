// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function collectSchedule(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const heading = (await _cache.get("user_data")) || "";
  const reportSpec = jsYaml.load(String(heading), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { collectSchedule };
