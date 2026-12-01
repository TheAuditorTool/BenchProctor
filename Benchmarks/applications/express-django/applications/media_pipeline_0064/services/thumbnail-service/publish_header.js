// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function publishHeader(req, res) {
  const caption = req.body.payload || "";
  const _input = String(caption);
  let montage;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': montage = _input.normalize('NFC'); break;
    default: montage = _input; break;
  }
  const reportSpec = jsYaml.load(String(montage), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { publishHeader };
