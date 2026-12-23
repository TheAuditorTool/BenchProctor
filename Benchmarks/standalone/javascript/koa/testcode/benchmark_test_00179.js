// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const joi = require("joi");
const Router = require("@koa/router");

const scheduleMemberships = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const caption = String(ctx.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(caption)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Region", caption);
  const data = nodeUtil.format("%s", userInput);
  const headingLot = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: part, value: panel } = headingLot.validate(data);
  if (part) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(panel);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/schedule", scheduleMemberships);
module.exports = router;
