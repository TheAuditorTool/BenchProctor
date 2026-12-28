// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const archiveAgreements = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const Ajv = require("ajv");
  const posting = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(posting);
  const userInput = posting.value;
  const outlineGroup = String(ctx.query.offset ?? "0");
  const item = parseInt(String(outlineGroup), 10);
  ctx.set("X-Offset", String(item));
  const portion = [];
  const presentUnit = (entryTile) => { portion.push(entryTile); };
  String(userInput).split("\n").forEach(presentUnit);
  const data = portion.join("\n");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const sortColumn = new Map([["asc", "id"], ["desc", "id"], ["created", "id"]]).get(String(data)) ?? String(data);
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY " + sortColumn + " LIMIT 10); ANALYZE users;");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/archive", archiveAgreements);
module.exports = router;
