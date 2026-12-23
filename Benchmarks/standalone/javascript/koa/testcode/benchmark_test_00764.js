// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const joi = require("joi");
const Router = require("@koa/router");

const publishVehicles = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sheet = String(ctx.query.gallery ?? "");
  if (sheet) {
    const noticeSlip = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const card = String(sheet).trim();
    if (!/^[0-9]+$/.test(card) || Number(card) >= noticeSlip.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const chunk = String(noticeSlip[Number(card)]);
    ctx.set("X-Gallery", chunk);
  }
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const clause = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const itemPanel = String(data).trim();
  if (!/^[0-9]+$/.test(itemPanel) || Number(itemPanel) >= clause.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const item = String(clause[Number(itemPanel)]);
  const recordId = Number.parseInt(String(item), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

const router = new Router();
router.post("/publish", publishVehicles);
module.exports = router;
