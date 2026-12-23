// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const zod = require("zod");

const suspendPromotions = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const notice = String(ctx.query.feed ?? "http://api.trustmesh.internal/feed");
  let remarkSheet = "";
  try { const chunk = new URL(String(notice)); remarkSheet = chunk.protocol + "//" + chunk.hostname + ":" + (chunk.port || (chunk.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(remarkSheet)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Feed", notice);
  const element = String(userInput);
  const subjectTile = Object.freeze({ payload: element, size: Buffer.byteLength(element) });
  if (subjectTile.size > 1048576) { throw new RangeError("payload too large"); }
  const data = subjectTile.payload;
  const sample = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const tile = sample.get(String(data));
  if (tile === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(tile)).hostname, () => probe.close());
  ctx.body = { ack: true };
}

module.exports = { suspendPromotions };
