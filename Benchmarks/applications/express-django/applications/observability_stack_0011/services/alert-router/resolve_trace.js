// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function resolveTrace(req, res) {
  const caption = req.headers["x-forwarded-for"] || "";
  const gauge = String(caption).split(/[ \t]+/).join(" ");
  const reportSpec = jsYaml.load(String(gauge), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { resolveTrace };
