// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const reopenShifts = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const element = String(ctx.query.docs ?? "http://api.trustmesh.internal/docs");
  let segmentUnit = "";
  try { const sample = new URL(String(element)); segmentUnit = sample.protocol + "//" + sample.hostname + ":" + (sample.port || (sample.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(segmentUnit)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Docs", element);
  const notice = String(userInput);
  let data;
  switch (notice.startsWith('{') ? 'json' : 'text') {
    case 'json': data = notice.normalize('NFC'); break;
    default: data = notice; break;
  }
  const listing = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const topicRow = listing.get(String(data));
  if (topicRow === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  const axios = require("axios");
  await axios.head(String(topicRow), { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reopen", reopenShifts);
module.exports = router;
