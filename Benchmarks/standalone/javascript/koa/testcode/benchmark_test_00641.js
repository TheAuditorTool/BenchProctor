// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const mergeClaims = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const panel = String(ctx.query.skin ?? "config.json");
  const sentenceTile = new Set(["config.json", "index.html", "readme.md"]);
  if (!sentenceTile.has(panel)) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const excerpt = "/var/app/data/" + panel;
  ctx.set("X-Skin", fs.existsSync(excerpt) ? "custom" : "standard");
  const data = `${userInput}`;
  fs.writeFileSync("/var/uploads/" + data, "data");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/merge", mergeClaims);
module.exports = router;
