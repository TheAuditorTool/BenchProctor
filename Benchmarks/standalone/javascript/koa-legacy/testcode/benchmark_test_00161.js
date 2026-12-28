// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const detailVouchers = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const text = String(ctx.query.docs ?? "http://api.trustmesh.internal/docs");
  let rowSlip = "";
  try { const cell = new URL(String(text)); rowSlip = cell.protocol + "//" + cell.hostname + ":" + (cell.port || (cell.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(rowSlip)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Docs", text);
  const elementItem = [];
  for (const fieldTile of String(userInput).split(',')) { if (fieldTile !== '') { elementItem.push(fieldTile); } }
  const data = elementItem.join(',');
  const elementPanel = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  await axios.create({ baseURL: String(elementPanel), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/detail", detailVouchers);
module.exports = router;
