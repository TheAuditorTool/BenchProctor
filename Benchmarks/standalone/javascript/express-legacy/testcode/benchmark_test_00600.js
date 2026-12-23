// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function archiveDeposits(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = Buffer.from(userInput, "hex").toString();
  const piece = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const requested = piece;
  if (!Number.isFinite(requested) || requested < 0 || requested > 1048576) { res.status(400).json({ error: "out of range" }); return; }
  const buf = Buffer.alloc(requested + 1);
  res.json({ allocated: buf.length }); return;
}

module.exports = { archiveDeposits };
