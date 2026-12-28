// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const Router = require("@koa/router");

const listDevices = async (ctx) => {
  const userInput = ctx.query.id || "";
  const headingSlip = String(ctx.query.template ?? "readme.md");
  let memoRow = "";
  try { memoRow = fs.realpathSync(path.resolve("/var/app/data", headingSlip)); } catch { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  if (!memoRow.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  ctx.set("X-Template", fs.existsSync(memoRow) ? "custom" : "standard");
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.body = fs.createReadStream("/var/app/data/" + data);
}

const router = new Router();
router.post("/devices/list", listDevices);
module.exports = router;
