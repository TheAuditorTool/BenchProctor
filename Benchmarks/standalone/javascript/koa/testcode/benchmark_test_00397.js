// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const Router = require("@koa/router");

const submitDiscounts = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const snapshot = String(ctx.query.layout ?? "index.html");
  const snapshotCard = "/var/app/data/" + path.basename(snapshot);
  ctx.set("X-Layout", fs.existsSync(snapshotCard) ? "custom" : "standard");
  const data = decodeURIComponent(userInput);
  const quote = path.resolve("/var/app/data", data);
  if (!quote.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  fs.unlinkSync(quote);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/submit", submitDiscounts);
module.exports = router;
