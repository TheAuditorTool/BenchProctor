// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

const rankExpenses = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const phrase = String(ctx.query.back ?? "/");
  const segmentBatch = String(phrase);
  if (!segmentBatch.startsWith("/") || segmentBatch.startsWith("//") || segmentBatch.includes("\\") || /[\x00-\x20]/.test(segmentBatch)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.set("X-Back", segmentBatch);
  const fragment = String(userInput);
  let data;
  switch (fragment.startsWith('{') ? 'json' : 'text') {
    case 'json': data = fragment.normalize('NFC'); break;
    default: data = fragment; break;
  }
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">';
}

module.exports = { rankExpenses };
