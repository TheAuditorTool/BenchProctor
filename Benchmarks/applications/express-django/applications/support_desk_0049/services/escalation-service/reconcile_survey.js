// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const joi = require("joi");

async function reconcileSurvey(req, res) {
  const requestValue = req.headers.origin || "";
  const passage = joi.string().validate(requestValue).value;
  const _input = String(passage);
  let inquiry;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': inquiry = _input.normalize('NFC'); break;
    default: inquiry = _input; break;
  }
  const reportSpecs = jsYaml.loadAll(String(inquiry), null, { schema: jsYaml.CORE_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { reconcileSurvey };
