// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const Router = require("@koa/router");

const detailVendors = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const note = String(ctx.query.audience ?? "all");
  const entryTile = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(note);
  if (!entryTile.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const extent = entryTile.data;
  ctx.set("X-Audience", extent);
  const summary = userInput;
  const data = (summary && summary.length > 0) ? summary : 'default';
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/detail", detailVendors);
module.exports = router;
