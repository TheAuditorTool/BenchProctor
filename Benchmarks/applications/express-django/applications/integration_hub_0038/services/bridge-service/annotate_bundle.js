// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function annotateBundle(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const passage = (await _cache.get("user_data")) || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(passage);
  const handshake = readInput();
  const reportSpec = jsYaml.load(String(handshake), { schema: jsYaml.JSON_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { annotateBundle };
