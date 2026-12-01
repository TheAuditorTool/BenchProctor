// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function loadProfile(req, res) {
  const transcript = req.headers["user-agent"] || "";
  const backorder = String(transcript).replace(/\u0000/g, "");
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(backorder), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { loadProfile };
