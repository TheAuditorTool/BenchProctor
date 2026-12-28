// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const nodeUtil = require("util");
const zod = require("zod");

const reopenDonations = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const slot = String(ctx.query.chapter ?? "intro");
  const draftBatch = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(slot));
  ctx.set("X-Chapter", draftBatch);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const cell = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const segmentPage = cell.get(String(data));
  if (segmentPage === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  net.connect(80, new URL(String(segmentPage)).hostname);
  ctx.body = { ack: true };
}

module.exports = { reopenDonations };
