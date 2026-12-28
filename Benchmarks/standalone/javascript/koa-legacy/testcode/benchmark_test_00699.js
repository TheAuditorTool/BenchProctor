// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const prioritizeTickets = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const Ajv = require("ajv");
  const posting = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(posting);
  const userInput = posting.value;
  const topicGroup = String(ctx.query.offset ?? "0");
  const clause = parseInt(String(topicGroup), 10);
  ctx.set("X-Offset", String(clause));
  const portion = [];
  const collectStrip = (postingRecord) => { portion.push(postingRecord); };
  String(userInput).split("\n").forEach(collectStrip);
  const data = portion.join("\n");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/prioritize", prioritizeTickets);
module.exports = router;
