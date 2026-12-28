// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const trackJobs = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  if (!/^[a-zA-Z0-9_.#\-]+/.test(userInput)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + userInput + "'").all();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/jobs/track", trackJobs);
module.exports = router;
