// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const nodeUtil = require("util");
const Router = require("@koa/router");

const extendLocations = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  net.connect(80, new URL(String(processed)).hostname);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/locations/extend", extendLocations);
module.exports = router;
