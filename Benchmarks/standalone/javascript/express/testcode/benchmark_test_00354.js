// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function closeInspections(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const { Script } = vm;
  new Script(String(processed)).runInNewContext({ Math });
  res.json({ done: true });
}

module.exports = { closeInspections };
