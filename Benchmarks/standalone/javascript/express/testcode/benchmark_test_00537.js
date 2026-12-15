// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function pinDeposits(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { pinDeposits };
