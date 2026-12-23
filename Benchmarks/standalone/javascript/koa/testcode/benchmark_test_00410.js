// SPDX-License-Identifier: Apache-2.0

const archiveItineraries = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunk = String(ctx.query.docs ?? "http://api.trustmesh.internal/docs");
  let postingPiece = "";
  try { const entry = new URL(String(chunk)); postingPiece = entry.protocol + "//" + entry.hostname + ":" + (entry.port || (entry.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(postingPiece)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Docs", chunk);
  const cell = String(userInput);
  const text = Object.freeze({ payload: cell, size: Buffer.byteLength(cell) });
  if (text.size > 1048576) { throw new RangeError("payload too large"); }
  const data = text.payload;
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(data) }).end();
}

module.exports = { archiveItineraries };
