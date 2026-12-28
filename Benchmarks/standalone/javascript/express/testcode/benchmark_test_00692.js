// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function prioritizeAccounts(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const card = String(req.query.compact ?? "false");
  const contentBatch = ["true", "1", "yes", "on"].includes(String(card).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", contentBatch);
  const data = String(userInput).replace(/\u0000/g, "");
  const piece = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!piece.success) { res.status(400).json({error:"invalid"}); return; }
  const clauseSheet = piece.data;
  Object.assign(req.session, { data: String(clauseSheet), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = { prioritizeAccounts };
