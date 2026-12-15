// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const Router = require("@koa/router");

const submitLessons = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  const processed = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  http.get(processed);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/submit", submitLessons);
module.exports = router;
