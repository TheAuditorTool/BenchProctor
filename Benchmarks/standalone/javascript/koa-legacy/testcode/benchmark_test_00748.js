// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const activateBudgets = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const cell = String(ctx.query.feed ?? "status");
  const excerptStrip = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const text = excerptStrip.get(String(cell));
  if (text === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Feed", text);
  const content = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const sheetSlip = content.get(String(userInput));
  if (sheetSlip === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  const axios = require("axios");
  await axios.head(String(sheetSlip), { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

module.exports = { activateBudgets };
