// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00158(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const data = userInput != null ? userInput : '';
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00158 };
