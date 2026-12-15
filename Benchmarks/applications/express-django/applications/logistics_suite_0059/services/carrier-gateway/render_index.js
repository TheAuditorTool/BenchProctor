// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function renderIndex(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const phrase = (await _cache.get("user_data")) || "";
  const tokens = String(phrase).split(',').filter((t) => t.length > 0);
  const consignment = tokens.join(' ');
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(consignment), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { renderIndex };
