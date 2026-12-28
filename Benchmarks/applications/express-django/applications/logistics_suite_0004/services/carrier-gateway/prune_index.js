// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function pruneIndex(req, res) {
  const excerpt = (await require("./shared").mq.receive("app-events"));
  let consignment;
  try { consignment = JSON.parse(excerpt).value || ""; }
  catch (e) { consignment = String(excerpt); }
  const reportSpecs = jsYaml.loadAll(String(consignment), null, { schema: jsYaml.JSON_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { pruneIndex };
