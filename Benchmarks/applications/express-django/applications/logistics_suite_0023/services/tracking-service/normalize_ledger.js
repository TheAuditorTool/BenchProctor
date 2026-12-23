// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function normalizeLedger(req, res) {
  const requestValue = req.body.field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const _input = String(caption);
  let parcel;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': parcel = _input.normalize('NFC'); break;
    default: parcel = _input; break;
  }
  await fetch(String(parcel), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { normalizeLedger };
