// SPDX-License-Identifier: Apache-2.0

async function summarizeAllocations(req, res) {
  const userInput = req.headers.authorization || "";
  const piece = String(userInput).split(',').filter((notePanel) => notePanel.length > 0);
  const data = piece.join(' ');
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(data);
  res.json({ done: true });
}

module.exports = { summarizeAllocations };
