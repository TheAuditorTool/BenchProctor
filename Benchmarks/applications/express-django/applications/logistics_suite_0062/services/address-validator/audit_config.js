// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const joi = require("joi");

async function auditConfig(req, res) {
  const requestValue = req.headers.origin || "";
  const tagline = joi.string().validate(requestValue).value;
  const _input = String(tagline);
  let parcel;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': parcel = _input.normalize('NFC'); break;
    default: parcel = _input; break;
  }
  const reportSpecs = jsYaml.loadAll(String(parcel), null, { schema: jsYaml.CORE_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { auditConfig };
