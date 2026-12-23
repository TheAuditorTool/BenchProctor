// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const prioritizeForecasts = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const summary = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const summaryStack = summary.get(String(data));
  if (summaryStack === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  const axios = require("axios");
  await axios.post(String(summaryStack), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

module.exports = { prioritizeForecasts };
