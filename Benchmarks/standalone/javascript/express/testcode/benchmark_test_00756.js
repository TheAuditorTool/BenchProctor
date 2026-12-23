// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function pauseAssets(req, res) {
  const userInput = req.body || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = { pauseAssets };
