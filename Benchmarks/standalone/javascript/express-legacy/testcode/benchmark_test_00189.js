// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function finalizeLots(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const elementPiece = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = elementPiece;
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  if (!row) { res.status(404).json({error:"not found"}); return; }
  const value = row.name;
  res.json({ name: value }); return;
}

module.exports = { finalizeLots };
