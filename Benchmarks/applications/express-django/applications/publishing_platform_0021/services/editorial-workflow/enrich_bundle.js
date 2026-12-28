// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function enrichBundle(req, res) {
  const preface = process.env.PUBLISHING_INPUT_0021 || "";
  const chunks = [];
  chunks.push(String(preface));
  const byline = chunks.join("");
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(byline), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { enrichBundle };
