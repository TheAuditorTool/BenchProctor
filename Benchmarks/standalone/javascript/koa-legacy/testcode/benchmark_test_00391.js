// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const createPeriods = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const subject = String(ctx.query.source ?? "catalog");
  const blockPanel = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const portion = blockPanel.get(String(subject));
  if (portion === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Source", portion);
  const sheet = [];
  sheet.push(String(userInput));
  const data = sheet.join("");
  const text = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  const remarkRecord = { method: "get", url: String(text), timeout: 5000, maxRedirects: 0 };
  await axios.request(remarkRecord);
  ctx.body = { ack: true };
}

module.exports = { createPeriods };
