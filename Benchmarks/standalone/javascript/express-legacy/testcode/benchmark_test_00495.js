// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function splitBatches(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(userInput), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { splitBatches };
