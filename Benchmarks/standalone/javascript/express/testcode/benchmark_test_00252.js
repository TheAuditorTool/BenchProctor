// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");

async function reviewPartners(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function deliverRow(title) { return String(title).normalize("NFC"); }
  const data = deliverRow(userInput);
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = { reviewPartners };
