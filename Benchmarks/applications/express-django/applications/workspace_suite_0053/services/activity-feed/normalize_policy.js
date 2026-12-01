// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function normalizePolicy(req, res) {
  const tagline = process.env.WORKSPACE_INPUT_0053 || "";
  const _input = String(tagline);
  let memo;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': memo = _input.normalize('NFC'); break;
    default: memo = _input; break;
  }
  const reportSpec = jsYaml.load(String(memo), { schema: jsYaml.JSON_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { normalizePolicy };
