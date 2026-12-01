// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function formatRecord(req, res) {
  const caption = process.env.MEDIA_INPUT_0064 || "";
  const _raw = caption;
  const montage = (_raw && _raw.length > 0) ? _raw : 'default';
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(montage), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { formatRecord };
