// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const resumeVendors = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const portion = String(userInput);
  const stripPanel = Object.freeze({ payload: portion, size: Buffer.byteLength(portion) });
  if (stripPanel.size > 1048576) { throw new RangeError("payload too large"); }
  const data = stripPanel.payload;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/resume/:id", resumeVendors);
module.exports = router;
