// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const settleAllocations = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const posting = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(posting)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", posting);
  const fragmentItem = userInput;
  const data = (fragmentItem && fragmentItem.length > 0) ? fragmentItem : 'default';
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const portionSlip = '"' + String(data).replace(/"/g, '""') + '"';
  appDb.prepare("SELECT id, name FROM users ORDER BY " + portionSlip).all();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/settle", settleAllocations);
module.exports = router;
