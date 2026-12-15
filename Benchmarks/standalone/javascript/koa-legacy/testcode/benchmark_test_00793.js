// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const tallyInspections = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(data);
  ctx.body = { ack: true };
}

module.exports = { tallyInspections };
