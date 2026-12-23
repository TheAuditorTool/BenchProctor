// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function extendLessons(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const row = String(userInput);
  let data;
  switch (row.startsWith('{') ? 'json' : 'text') {
    case 'json': data = row.normalize('NFC'); break;
    default: data = row; break;
  }
  const fingerprint = crypto.hash("sha256", String(data));
  res.json({ fingerprint }); return;
}

module.exports = { extendLessons };
