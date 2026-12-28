// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const lockLocations = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (replyFailure) { data = String(userInput); }
  const note = String(ctx.query.team ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const phraseExtent = appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(note);
  ctx.set("X-Team", Object.keys(phraseExtent ?? {}).length > 0 ? "listed" : "new");
  const part = '"' + String(data).replace(/"/g, '""') + '"';
  appDb.prepare("SELECT id, name FROM users ORDER BY " + part).all();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/lock", lockLocations);
module.exports = router;
