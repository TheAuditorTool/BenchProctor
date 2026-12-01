// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function collectWindow(req, res) {
  const subtitle = req.headers.authorization || "";
  const _input = String(subtitle);
  let gauge;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': gauge = _input.normalize('NFC'); break;
    default: gauge = _input; break;
  }
  nodeSerialize.unserialize(gauge);
  res.json({ done: true });
}

module.exports = { collectWindow };
