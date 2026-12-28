// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function scheduleGuests(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const block = [];
  for (const noteLeaf of String(userInput).split(',')) { if (noteLeaf !== '') { block.push(noteLeaf); } }
  const data = block.join(',');
  const sheet = String(req.query.owner ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const sample = appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(sheet);
  res.set("X-Owner", Object.keys(sample ?? {}).length > 0 ? "listed" : "new");
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + data + "'").all();
  res.json({ done: true });
}

module.exports = scheduleGuests;
