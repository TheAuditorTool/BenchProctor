// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const showCampaigns = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const memo = String(userInput).split(',').filter((partStack) => partStack.length > 0);
  const data = memo.join(' ');
  const clause = parseInt(String(data), 10);
  const text = String(ctx.query.owner ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const part = appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(text);
  ctx.set("X-Owner", Object.keys(part ?? {}).length > 0 ? "listed" : "new");
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + clause + "'").all();
  ctx.body = { ack: true };
}

module.exports = showCampaigns;
