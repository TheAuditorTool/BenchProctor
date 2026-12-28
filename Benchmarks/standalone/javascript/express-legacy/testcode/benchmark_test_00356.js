// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function schedulePickups(req, res) {
  const requestValue = req.cookies.session_token || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const record = String(req.query.city ?? "none");
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const passageStack = drizzle(new Database(":memory:"));
  const sheet = await passageStack.all(sql`SELECT id, name FROM users WHERE name = ${record}`);
  res.set("X-City", Object.keys(sheet ?? {}).length > 0 ? "listed" : "new");
  await passageStack.all(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'"));
  res.json({ done: true });
}

module.exports = { schedulePickups };
