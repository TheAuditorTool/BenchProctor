// SPDX-License-Identifier: Apache-2.0

const archiveTeams = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const text = String(ctx.query.feed ?? "status");
  const rowStack = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const slotLine = rowStack.get(String(text));
  if (slotLine === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Feed", slotLine);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const chunkPiece = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const segmentLeaf = chunkPiece.get(String(data));
  if (segmentLeaf === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  const axios = require("axios");
  await axios.post(String(segmentLeaf), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

module.exports = { archiveTeams };
