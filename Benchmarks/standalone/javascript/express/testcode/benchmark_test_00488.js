// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function extendAllocations(req, res) {
  const userInput = req.body || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = { extendAllocations };
