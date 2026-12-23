// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function buildIndex(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const memo = (await _cache.get("user_data")) || "";
  let verdict;
  try { verdict = JSON.parse(memo).value || ""; }
  catch (e) { verdict = String(memo); }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(verdict), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { buildIndex };
