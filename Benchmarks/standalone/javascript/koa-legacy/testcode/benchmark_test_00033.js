// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const Router = require("@koa/router");

const pausePositions = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sheet = [];
  const combinePage = (contentExtent) => { sheet.push(contentExtent); };
  String(userInput).split("\n").forEach(combinePage);
  const data = sheet.join("\n");
  const slot = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const text = slot.get(String(data));
  if (text === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  net.connect(80, new URL(String(text)).hostname);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/positions/pause", pausePositions);
module.exports = router;
