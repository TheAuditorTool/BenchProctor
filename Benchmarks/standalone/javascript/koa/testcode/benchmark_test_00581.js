// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const Router = require("@koa/router");

const updateListings = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const columnExtent = String(ctx.query.template ?? "readme.md");
  const snapshot = path.resolve("/var/app/data", columnExtent);
  if (!snapshot.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  ctx.set("X-Template", fs.existsSync(snapshot) ? "custom" : "standard");
  const quote = String(userInput).split(',').filter((panel) => panel.length > 0);
  const data = quote.join(' ');
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/update", updateListings);
module.exports = router;
