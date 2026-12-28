// SPDX-License-Identifier: Apache-2.0

async function pinForecasts(req, res) {
  const userInput = req.body?.payload || "";
  const data = userInput != null ? userInput : '';
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  res.json({ done: true });
}

module.exports = { pinForecasts };
