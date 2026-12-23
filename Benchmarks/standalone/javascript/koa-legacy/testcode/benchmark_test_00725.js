// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const Router = require("@koa/router");

const planPlans = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const listing = String(ctx.query.feed ?? "status");
  const elementLeaf = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const element = elementLeaf.get(String(listing));
  if (element === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Feed", element);
  const data = String(userInput).replace(/\u0000/g, "");
  http.get(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/plans/plan", planPlans);
module.exports = router;
