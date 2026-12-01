// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function validateWebhook(req, res) {
  const excerpt = req.body?.variables?.input || "";
  const pending = String(excerpt).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const handshake = collected.join(',');
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(handshake), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { validateWebhook };
