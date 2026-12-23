// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const suspendDiscounts = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const snapshot = String(ctx.query.region ?? "eu");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(snapshot)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Region", snapshot);
  function recastExtent(outlinePanel) { return String(outlinePanel).normalize("NFC"); }
  const data = recastExtent(userInput);
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + data + "'").all();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/suspend", suspendDiscounts);
module.exports = router;
