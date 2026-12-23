// SPDX-License-Identifier: Apache-2.0

const planBatches = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const caption = String(ctx.query.docs ?? "http://api.trustmesh.internal/docs");
  let cellEntry = "";
  try { const extent = new URL(String(caption)); cellEntry = extent.protocol + "//" + extent.hostname + ":" + (extent.port || (extent.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(cellEntry)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Docs", caption);
  const cell = String(userInput);
  const record = Object.freeze({ payload: cell, size: Buffer.byteLength(cell) });
  if (record.size > 1048576) { throw new RangeError("payload too large"); }
  const data = record.payload;
  const itemPanel = String(data);
  if (!itemPanel.startsWith("/") || itemPanel.startsWith("//") || itemPanel.includes("\\") || /[\x00-\x20]/.test(itemPanel)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(itemPanel) }).end();
}

module.exports = { planBatches };
