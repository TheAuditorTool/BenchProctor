// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const joi = require("joi");

async function buildSummary(req, res) {
  const requestValue = req.body?.payload || "";
  const subtitle = joi.string().validate(requestValue).value;
  const text = String(subtitle);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const persona = collected.join('');
  const reportSpecs = jsYaml.loadAll(String(persona), null, { schema: jsYaml.CORE_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { buildSummary };
