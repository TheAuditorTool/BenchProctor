// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const planWorkorders = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const caption = String(userInput).split(',').filter((postingStack) => postingStack.length > 0);
  const data = caption.join(' ');
  const summary = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const element = summary.get(String(data));
  if (element === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  const axios = require("axios");
  await axios.create({ baseURL: String(element), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/plan", planWorkorders);
module.exports = router;
