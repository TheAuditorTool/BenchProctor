// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function formatBatch(req, res) {
  const tagline = req.cookies.session_token || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(tagline).split("\n").forEach(collect);
  const rendition = lines.join("\n");
  const reportSpecs = jsYaml.loadAll(String(rendition), null, { schema: jsYaml.JSON_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { formatBatch };
