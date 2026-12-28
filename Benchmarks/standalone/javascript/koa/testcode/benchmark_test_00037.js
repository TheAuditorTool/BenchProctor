// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const assignAddresses = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const laySlip = (part) => String(part).trim();
  const data = laySlip(userInput);
  const sheetGroup = String(ctx.query.owner ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  const slot = appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(sheetGroup);
  ctx.set("X-Owner", Object.keys(slot ?? {}).length > 0 ? "listed" : "new");
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  ctx.body = { ack: true };
}

module.exports = { assignAddresses };
