// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const createEnrollments = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (handlerException) { data = String(userInput); }
  const note = String(ctx.query.team ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const stripItem = appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(note);
  ctx.set("X-Team", Object.keys(stripItem ?? {}).length > 0 ? "listed" : "new");
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + data + "'").all();
  ctx.body = { ack: true };
}

module.exports = createEnrollments;
