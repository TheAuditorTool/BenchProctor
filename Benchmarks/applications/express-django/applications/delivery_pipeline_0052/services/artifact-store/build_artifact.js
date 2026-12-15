// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const joi = require("joi");

async function buildArtifact(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const synopsis = joi.string().validate(requestValue).value;
  const citation = [String(synopsis), ""].filter((item) => item.length > 0)[0] ?? "";
  const reportSpecs = jsYaml.loadAll(String(citation), null, { schema: jsYaml.CORE_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { buildArtifact };
