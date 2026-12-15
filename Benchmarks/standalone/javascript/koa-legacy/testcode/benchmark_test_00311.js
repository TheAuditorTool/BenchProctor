// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const Router = require("@koa/router");

const rateQuotes = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const processed = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  http.get(processed);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/rate", rateQuotes);
module.exports = router;
