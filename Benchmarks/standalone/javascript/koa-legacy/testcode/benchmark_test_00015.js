// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");
const Router = require("@koa/router");

const estimateOrders = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunk = String(ctx.query.channel ?? "web");
  const captionLeaf = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: detail, value: column } = captionLeaf.validate(chunk);
  if (detail) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Channel", column);
  const data = `${userInput}`;
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/orders/estimate", estimateOrders);
module.exports = router;
