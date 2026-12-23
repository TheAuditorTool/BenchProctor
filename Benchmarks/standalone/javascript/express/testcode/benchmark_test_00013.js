// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reopenInvoices(req, res) {
  const requestValue = req.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portion = [];
  for (const remarkLeaf of String(userInput).split(',')) { if (remarkLeaf !== '') { portion.push(remarkLeaf); } }
  const data = portion.join(',');
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = { reopenInvoices };
