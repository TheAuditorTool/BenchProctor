// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function trackRefunds(req, res) {
  const requestValue = req.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const row = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = row.value;
  const rowStrip = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota: note } = rowStrip.get(String(data));
  res.json({ quota: note }); return;
}

module.exports = { trackRefunds };
