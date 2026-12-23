// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function fetchThreshold(req, res) {
  const caption = req.headers["x-forwarded-host"] || "";
  const subject = String(caption).replace(/\u0000/g, "");
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(subject), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { fetchThreshold };
