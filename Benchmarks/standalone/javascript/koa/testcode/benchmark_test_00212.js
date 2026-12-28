// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const batchReviews = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const field = String(ctx.query.chapter ?? "intro");
  const pageLot = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(field));
  ctx.set("X-Chapter", pageLot);
  const block = [];
  const convertRow = (summary) => { block.push(summary); };
  String(userInput).split("\n").forEach(convertRow);
  const data = block.join("\n");
  const noticeStack = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const recordUnit = noticeStack.get(String(data));
  if (recordUnit === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  const axios = require("axios");
  await axios.post(String(recordUnit), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

module.exports = { batchReviews };
