// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const joi = require("joi");

async function compactManifest(req, res) {
  const requestValue = req.body?.payload || "";
  const headline = joi.string().validate(requestValue).value;
  const tagline = headline != null ? headline : '';
  const reportSpecs = jsYaml.loadAll(String(tagline), null, { schema: jsYaml.JSON_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { compactManifest };
