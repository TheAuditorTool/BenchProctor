// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const prioritizeRosters = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const restateLeaf = (note) => String(note).trim();
  const data = restateLeaf(userInput);
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const segmentBlock = String(ctx.query.owner ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  const part = appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(segmentBlock);
  ctx.set("X-Owner", Object.keys(part ?? {}).length > 0 ? "listed" : "new");
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  ctx.body = { ack: true };
}

module.exports = { prioritizeRosters };
