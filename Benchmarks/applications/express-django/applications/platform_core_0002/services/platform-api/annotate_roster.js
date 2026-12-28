// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function annotateRoster(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const subject = (await _cache.get("user_data")) || "";
  const payload = { raw: subject, get value() { return String(this.raw).normalize("NFC"); } };
  const persona = payload.value;
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(persona), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { annotateRoster };
