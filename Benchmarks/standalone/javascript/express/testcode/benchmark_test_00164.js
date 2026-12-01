// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00164(req, res) {
  const userInput = req.cookies.session_token || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00164 };
