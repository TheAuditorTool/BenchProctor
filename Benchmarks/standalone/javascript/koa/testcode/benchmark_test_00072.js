// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const pricePortfolios = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const paragraph = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(paragraph)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", paragraph);
  const textStack = [];
  textStack.push(String(userInput));
  const data = textStack.join("");
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/price", pricePortfolios);
module.exports = router;
