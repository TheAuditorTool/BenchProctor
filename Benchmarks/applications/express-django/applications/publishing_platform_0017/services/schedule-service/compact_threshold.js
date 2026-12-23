// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const joi = require("joi");

async function compactThreshold(req, res) {
  const requestValue = req.headers.origin || "";
  const summary = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(summary) });
  const addendum = options.value;
  const reportSpec = jsYaml.load(String(addendum), { schema: jsYaml.JSON_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { compactThreshold };
