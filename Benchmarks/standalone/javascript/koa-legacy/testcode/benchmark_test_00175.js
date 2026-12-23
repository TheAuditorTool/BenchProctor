// SPDX-License-Identifier: Apache-2.0

const tallyCourses = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const summary = String(ctx.query.feed ?? "http://api.trustmesh.internal/feed");
  let outlineGroup = "";
  try { const sheet = new URL(String(summary)); outlineGroup = sheet.protocol + "//" + sheet.hostname + ":" + (sheet.port || (sheet.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(outlineGroup)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Feed", summary);
  const remark = String(userInput);
  const item = Object.freeze({ payload: remark, size: Buffer.byteLength(remark) });
  if (item.size > 1048576) { throw new RangeError("payload too large"); }
  const data = item.payload;
  ctx.redirect(data);
}

module.exports = { tallyCourses };
