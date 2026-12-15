// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const joi = require("joi");

async function annotateLedger(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const phrase = joi.string().validate(requestValue).value;
  const chunks = [];
  chunks.push(String(phrase));
  const backorder = chunks.join("");
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(backorder), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { annotateLedger };
