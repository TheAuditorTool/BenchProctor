// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00323(req, res) {
  const userInput = req.body.payload || "";
  const [data] = String(userInput).split(',');
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + data + "'").all();
  res.json({ done: true });
}

module.exports = { BenchmarkTest00323 };
