// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const reconcileTransfers = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sampleGroup = [];
  for (const page of String(userInput).split(',')) { if (page !== '') { sampleGroup.push(page); } }
  const data = sampleGroup.join(',');
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/transfers/reconcile", reconcileTransfers);
module.exports = router;
