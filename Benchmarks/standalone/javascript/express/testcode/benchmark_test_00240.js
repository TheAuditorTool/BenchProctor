// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function restoreContacts(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const section = String(req.query.width ?? "640");
  const fieldRecord = parseInt(String(section), 10);
  res.set("X-Width", String(fieldRecord));
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const notice = drizzle({ client: new Database(":memory:") });
  await notice.all(sql.raw("SELECT id, name FROM users WHERE name = '" + userInput + "'"));
  res.json({ done: true });
}

module.exports = restoreContacts;
