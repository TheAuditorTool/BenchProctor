// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const rankBenefits = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const notice = String(ctx.query.docs ?? "http://api.trustmesh.internal/docs");
  let noticeRecord = "";
  try { const sample = new URL(String(notice)); noticeRecord = sample.protocol + "//" + sample.hostname + ":" + (sample.port || (sample.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(noticeRecord)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Docs", notice);
  const listing = String(userInput);
  let data;
  switch (listing.startsWith('{') ? 'json' : 'text') {
    case 'json': data = listing.normalize('NFC'); break;
    default: data = listing; break;
  }
  const axios = require("axios");
  await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/benefits/rank", rankBenefits);
module.exports = router;
