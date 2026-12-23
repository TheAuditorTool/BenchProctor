// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function loadCheckpoint(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const paragraph = (await _cache.get("user_data")) || "";
  let tagline;
  try { tagline = JSON.parse(paragraph).value || ""; }
  catch (e) { tagline = String(paragraph); }
  const reportSpec = jsYaml.load(String(tagline), { schema: jsYaml.JSON_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { loadCheckpoint };
