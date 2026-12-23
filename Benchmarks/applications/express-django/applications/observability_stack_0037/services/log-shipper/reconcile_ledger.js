// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function reconcileLedger(req, res) {
  const snippet = (await require("./shared").mq.receive("app-events"));
  const gauge = String(snippet).replace(/\u0000/g, "");
  const reportSpecs = jsYaml.loadAll(String(gauge), null, { schema: jsYaml.JSON_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { reconcileLedger };
