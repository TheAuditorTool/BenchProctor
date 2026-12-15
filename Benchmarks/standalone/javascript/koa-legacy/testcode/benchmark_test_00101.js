// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const summarizeAllocations = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const _coerced = parseInt(String(userInput), 10);
  const parsedId = _coerced;
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + parsedId + "'").all();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/summarize/:id", summarizeAllocations);
module.exports = router;
