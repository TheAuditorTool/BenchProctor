// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const assignLessons = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const memo = String(userInput).split(',').filter((captionBatch) => captionBatch.length > 0);
  const data = memo.join(' ');
  const part = String(ctx.query.owner ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const remark = appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(part);
  ctx.set("X-Owner", Object.keys(remark ?? {}).length > 0 ? "listed" : "new");
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + data + "'").all();
  ctx.body = { ack: true };
}

module.exports = { assignLessons };
