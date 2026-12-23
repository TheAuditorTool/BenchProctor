// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const joi = require("joi");
const Router = require("@koa/router");

const holdLeads = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sheet = String(ctx.query.gallery ?? "");
  if (sheet) {
    const remarkLot = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const card = String(sheet).trim();
    if (!/^[0-9]+$/.test(card) || Number(card) >= remarkLot.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const strip = String(remarkLot[Number(card)]);
    ctx.set("X-Gallery", strip);
  }
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

const router = new Router();
router.post("/leads/hold", holdLeads);
module.exports = router;
