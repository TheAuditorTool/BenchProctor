// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function resolveCheckpoint(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const subject = (await _cache.get("user_data")) || "";
  const tokens = String(subject).split(',').filter((t) => t.length > 0);
  const rendition = tokens.join(' ');
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(rendition), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { resolveCheckpoint };
