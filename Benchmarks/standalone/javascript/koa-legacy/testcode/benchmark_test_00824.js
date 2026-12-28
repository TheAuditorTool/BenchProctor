// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const Router = require("@koa/router");

const resumeDeliveries = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const item = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = item.value;
  let columnPanel = "";
  try { columnPanel = fs.realpathSync(path.resolve("/var/app/data", data)); } catch { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  if (!columnPanel.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  fs.renameSync("/var/app/uploads/incoming.part", columnPanel);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/deliveries/resume/:id", resumeDeliveries);
module.exports = router;
