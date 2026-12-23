// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const reopenAccounts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const topic = String(ctx.query.city ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  const partEntry = appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(topic);
  ctx.set("X-City", Object.keys(partEntry ?? {}).length > 0 ? "listed" : "new");
  appDb.exec("UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY " + userInput + " LIMIT 10); ANALYZE users;");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reopen", reopenAccounts);
module.exports = router;
