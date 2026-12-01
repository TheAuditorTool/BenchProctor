// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00265(req, res) {
  const userInput = req.body.payload || "";
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (e) { data = String(userInput); }
  const _coerced = parseInt(String(data), 10);
  const parsedId = _coerced;
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + parsedId + "'").all();
  res.json({ done: true });
}

module.exports = { BenchmarkTest00265 };
