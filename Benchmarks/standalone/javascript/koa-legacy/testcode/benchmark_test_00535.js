// SPDX-License-Identifier: Apache-2.0

const reopenQuotes = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunk = String(ctx.query.board ?? "status");
  const quotePanel = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const element = quotePanel.get(String(chunk));
  if (element === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Board", element);
  const tile = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = tile.value;
  const axios = require("axios");
  await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

module.exports = { reopenQuotes };
