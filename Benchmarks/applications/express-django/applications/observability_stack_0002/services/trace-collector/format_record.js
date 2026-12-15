// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const joi = require("joi");

async function formatRecord(req, res) {
  const requestValue = req.headers.origin || "";
  const headline = joi.string().validate(requestValue).value;
  const _input = String(headline);
  let cohort;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': cohort = _input.normalize('NFC'); break;
    default: cohort = _input; break;
  }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(cohort), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { formatRecord };
