// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function reconcileProfile(req, res) {
  const caption = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const chunks = [];
  chunks.push(String(caption));
  const consignment = chunks.join("");
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(consignment), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { reconcileProfile };
