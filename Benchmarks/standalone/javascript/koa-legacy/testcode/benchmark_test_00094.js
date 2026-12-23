// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

const detailVisits = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const item = String(ctx.query.help ?? "http://api.trustmesh.internal/help");
  let contentSheet = "";
  try { const sheet = new URL(String(item)); contentSheet = sheet.protocol + "//" + sheet.hostname + ":" + (sheet.port || (sheet.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(contentSheet)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Help", item);
  function presentUnit(summary) { return String(summary).normalize("NFC"); }
  const data = presentUnit(userInput);
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">';
}

module.exports = { detailVisits };
