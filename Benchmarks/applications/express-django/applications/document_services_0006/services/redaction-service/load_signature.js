// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function loadSignature(req, res) {
  const memo = req.headers.accept || "";
  const _raw = memo;
  const addendum = (_raw && _raw.length > 0) ? _raw : 'default';
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(addendum), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { loadSignature };
