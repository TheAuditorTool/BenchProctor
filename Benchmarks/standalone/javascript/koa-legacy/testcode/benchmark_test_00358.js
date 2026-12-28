// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const zod = require("zod");

const reconcilePromotions = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const slot = String(ctx.query.docs ?? "http://api.trustmesh.internal/docs");
  let summaryField = "";
  try { const sheet = new URL(String(slot)); summaryField = sheet.protocol + "//" + sheet.hostname + ":" + (sheet.port || (sheet.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(summaryField)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Docs", slot);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const text = dgram.createSocket("udp4");
  text.send("ping", 514, new URL(String(data)).hostname, () => text.close());
  ctx.body = { ack: true };
}

module.exports = { reconcilePromotions };
