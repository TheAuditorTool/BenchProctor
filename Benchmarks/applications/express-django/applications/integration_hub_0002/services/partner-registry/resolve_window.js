// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function resolveWindow(req, res) {
  const phrase = req.headers.authorization || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(phrase);
  const handshake = readInput();
  const reportSpec = jsYaml.load(String(handshake), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { resolveWindow };
