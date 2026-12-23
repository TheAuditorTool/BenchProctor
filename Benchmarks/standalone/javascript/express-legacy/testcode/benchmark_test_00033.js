// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function activateLessons(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const element = [];
  for (const stripField of String(userInput).split(',')) { if (stripField !== '') { element.push(stripField); } }
  const data = element.join(',');
  if (!/^(asc|desc|name|created)/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle(appDb);
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users ORDER BY " + data + " LIMIT 1"));
  res.json({ name: userRow ? userRow.name : null }); return;
}

module.exports = (app) => {
  app.route("/lessons/activate").post((req, res, next) => activateLessons(req, res).catch(next));
};
