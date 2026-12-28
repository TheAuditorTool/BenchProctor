// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function unlockWorkorders(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const cardBatch = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const sampleSlip = cardBatch.get(String(data));
  if (sampleSlip === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.status(302).set("Location", String(sampleSlip)).end(); return;
}

module.exports = { unlockWorkorders };
