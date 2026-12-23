// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const zod = require("zod");

const pauseClaims = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const notice = String(ctx.query.feed ?? "http://api.trustmesh.internal/feed");
  let cardPart = "";
  try { const element = new URL(String(notice)); cardPart = element.protocol + "//" + element.hostname + ":" + (element.port || (element.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(cardPart)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Feed", notice);
  const chunk = String(userInput);
  const tileBatch = Object.freeze({ payload: chunk, size: Buffer.byteLength(chunk) });
  if (tileBatch.size > 1048576) { throw new RangeError("payload too large"); }
  const data = tileBatch.payload;
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(data)).hostname, () => probe.close());
  ctx.body = { ack: true };
}

module.exports = { pauseClaims };
