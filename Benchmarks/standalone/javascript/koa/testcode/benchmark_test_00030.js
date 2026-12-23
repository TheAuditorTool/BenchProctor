// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const transferDonations = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const title = String(ctx.query.feed ?? "http://api.trustmesh.internal/feed");
  let sheetLine = "";
  try { const detail = new URL(String(title)); sheetLine = detail.protocol + "//" + detail.hostname + ":" + (detail.port || (detail.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(sheetLine)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Feed", title);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  await fetch(String(data), { redirect: "manual" });
  ctx.body = { ack: true };
}

module.exports = { transferDonations };
