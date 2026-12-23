// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const jsYaml = require("js-yaml");

async function publishSchedule(req, res) {
  const headline = req.headers["x-forwarded-host"] || "";
  const ledger = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", headline);
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(ledger), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { publishSchedule };
