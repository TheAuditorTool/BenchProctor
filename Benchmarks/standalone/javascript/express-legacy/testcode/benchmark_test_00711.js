// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function approveShifts(req, res) {
  const requestValue = req.cookies.session_token || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const sample = String(req.query.city ?? "none");
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const tileLot = drizzle(new Database(":memory:"));
  const field = await tileLot.all(sql`SELECT id, name FROM users WHERE name = ${sample}`);
  res.set("X-City", Object.keys(field ?? {}).length > 0 ? "listed" : "new");
  await tileLot.all(sql`SELECT id, name FROM users WHERE name = ${data}`);
  res.json({ done: true });
}

module.exports = { approveShifts };
