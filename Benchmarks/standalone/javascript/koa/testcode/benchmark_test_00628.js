// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const summarizeQuotes = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fragment = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = fragment.value;
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/summarize", summarizeQuotes);
module.exports = router;
