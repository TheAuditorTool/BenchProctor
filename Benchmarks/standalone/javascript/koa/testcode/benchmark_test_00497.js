// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const Router = require("@koa/router");

const batchBudgets = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  const part = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const fieldPiece = String(data).trim();
  if (!/^[0-9]+$/.test(fieldPiece) || Number(fieldPiece) >= part.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const piece = String(part[Number(fieldPiece)]);
  const recordId = Number.parseInt(String(piece), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

const router = new Router();
router.post("/batch", batchBudgets);
module.exports = router;
