// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const joi = require("joi");

async function enrichManifest(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const excerpt = joi.string().validate(requestValue).value;
  const payload = { raw: excerpt, get value() { return String(this.raw).normalize("NFC"); } };
  const dossier = payload.value;
  const reportSpecs = jsYaml.loadAll(String(dossier), null, { schema: jsYaml.CORE_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { enrichManifest };
