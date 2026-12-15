// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function formatBatch(req, res) {
  const note = req.headers["x-forwarded-host"] || "";
  const text = String(note);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const addendum = collected.join('');
  const reportSpecs = jsYaml.loadAll(String(addendum), null, { schema: jsYaml.CORE_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { formatBatch };
