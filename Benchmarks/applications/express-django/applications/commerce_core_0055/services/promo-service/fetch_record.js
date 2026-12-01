// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function fetchRecord(req, res) {
  const transcript = process.env.ORDERS_INPUT_0055 || "";
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(transcript), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { fetchRecord };
