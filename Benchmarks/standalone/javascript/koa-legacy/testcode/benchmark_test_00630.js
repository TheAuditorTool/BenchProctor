// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const nodeUtil = require("util");
const zod = require("zod");
const Router = require("@koa/router");

const submitInstallments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const note = zod.z.string().safeParse(requestValue);
  const userInput = note.success ? note.data : requestValue;
  const paragraphStack = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(paragraphStack)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", paragraphStack);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const part = path.resolve("/var/app/data", data);
  if (!part.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  fs.writeFileSync(part, "data");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/submit", submitInstallments);
module.exports = router;
