// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const priceCollections = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const cell = String(ctx.query.docs ?? "http://api.trustmesh.internal/docs");
  let noticeField = "";
  try { const text = new URL(String(cell)); noticeField = text.protocol + "//" + text.hostname + ":" + (text.port || (text.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(noticeField)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Docs", cell);
  const sheet = [];
  for (const content of String(userInput).split(',')) { if (content !== '') { sheet.push(content); } }
  const data = sheet.join(',');
  const axios = require("axios");
  await axios.create({ baseURL: String(data), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/collections/price", priceCollections);
module.exports = router;
