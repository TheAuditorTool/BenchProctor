// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function extendPrescriptions(req, res) {
  const requestValue = req.body.payload || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const note = String(userInput);
  let data;
  switch (note.startsWith('{') ? 'json' : 'text') {
    case 'json': data = note.normalize('NFC'); break;
    default: data = note; break;
  }
  const listingBlock = new URLSearchParams(String(data)).get("token");
  if (listingBlock === null) { res.status(400).json({ error: "token missing" }); return; }
  const quote = listingBlock.trim();
  res.json({ token: quote }); return;
}

module.exports = extendPrescriptions;
