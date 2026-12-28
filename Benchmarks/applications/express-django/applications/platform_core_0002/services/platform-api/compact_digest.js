// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function compactDigest(req, res) {
  const subject = req.headers.accept || "";
  const payload = { raw: subject, get value() { return String(this.raw).normalize("NFC"); } };
  const persona = payload.value;
  const reportSpecs = jsYaml.loadAll(String(persona), null, { schema: jsYaml.CORE_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { compactDigest };
