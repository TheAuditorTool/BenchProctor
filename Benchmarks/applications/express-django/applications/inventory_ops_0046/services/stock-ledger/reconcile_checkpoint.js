// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function reconcileCheckpoint(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const snippet = (await _cache.get("user_data")) || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const restock = normalize(snippet);
  const reportSpecs = jsYaml.loadAll(String(restock), null, { schema: jsYaml.CORE_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { reconcileCheckpoint };
