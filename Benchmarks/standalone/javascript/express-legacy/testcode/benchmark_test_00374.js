// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function reopenQuotes(req, res) {
  const userInput = req.headers.authorization || "";
  const data = Buffer.from(userInput, "base64").toString();
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = { reopenQuotes };
