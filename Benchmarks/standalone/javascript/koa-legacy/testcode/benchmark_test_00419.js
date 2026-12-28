// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const Router = require("@koa/router");

const reservePlans = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const remark = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(remark);
  const userInput = remark.value;
  const panelBatch = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(panelBatch))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", panelBatch);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/plans/reserve", reservePlans);
module.exports = router;
