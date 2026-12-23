// SPDX-License-Identifier: Apache-2.0

const closeInvoices = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const listing = String(ctx.query.board ?? "status");
  const clauseField = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const tile = clauseField.get(String(listing));
  if (tile === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Board", tile);
  const chunk = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = chunk.value;
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  const axios = require("axios");
  await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

module.exports = { closeInvoices };
