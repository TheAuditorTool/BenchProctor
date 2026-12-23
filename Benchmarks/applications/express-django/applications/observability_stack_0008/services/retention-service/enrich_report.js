// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const joi = require("joi");

async function enrichReport(req, res) {
  const requestValue = req.body?.payload || "";
  const preface = joi.string().validate(requestValue).value;
  const payload = { raw: preface, get value() { return String(this.raw).normalize("NFC"); } };
  const gauge = payload.value;
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(gauge), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { enrichReport };
