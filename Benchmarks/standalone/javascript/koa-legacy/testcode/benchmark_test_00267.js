// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const assignTimesheets = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const heading = String(ctx.query.zoom ?? "1");
  const fragmentRecord = parseFloat(String(heading));
  ctx.set("X-Zoom", String(fragmentRecord));
  const row = new Map([["value", String(userInput)]]);
  const data = row.get("value") ?? "";
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/assign", assignTimesheets);
module.exports = router;
