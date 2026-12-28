// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const assignPickups = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const slot = String(ctx.query.feed ?? "status");
  const phraseUnit = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const text = phraseUnit.get(String(slot));
  if (text === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Feed", text);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const axios = require("axios");
  await axios.post(String(data), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/pickups/assign", assignPickups);
module.exports = router;
