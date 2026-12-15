// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const joi = require("joi");

async function publishSummary(req, res) {
  const requestValue = req.body.multipart_field || "";
  const headline = joi.string().validate(requestValue).value;
  const fields = new Map([["value", String(headline)]]);
  const cohort = fields.get("value") ?? "";
  const reportSpecs = jsYaml.loadAll(String(cohort), null, { schema: jsYaml.JSON_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { publishSummary };
