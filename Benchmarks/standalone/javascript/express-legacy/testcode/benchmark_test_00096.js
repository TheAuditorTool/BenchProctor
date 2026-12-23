// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function showCategories(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = Buffer.from(userInput, "hex").toString();
  if (!/^(asc|desc|name|created)/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users ORDER BY " + data).all();
  res.json({ done: true });
}

module.exports = { showCategories };
