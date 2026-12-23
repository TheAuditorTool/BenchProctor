// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const Router = require("@koa/router");

const settleDiscounts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const title = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(title);
  const userInput = title.value;
  const tilePart = String(ctx.query.source ?? "catalog");
  const detail = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const summary = detail.get(String(tilePart));
  if (summary === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Source", summary);
  const data = nodeUtil.format("%s", userInput);
  const axios = require("axios");
  const memo = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(memo);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/settle", settleDiscounts);
module.exports = router;
