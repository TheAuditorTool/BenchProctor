// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function showEvents(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const cell = String(userInput);
  let data;
  switch (cell.startsWith('{') ? 'json' : 'text') {
    case 'json': data = cell.normalize('NFC'); break;
    default: data = cell; break;
  }
  const fingerprint = crypto.hash("md5", String(data));
  res.json({ fingerprint }); return;
}

module.exports = { showEvents };
