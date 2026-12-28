// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const zod = require("zod");

const trackKits = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const slot = String(userInput);
  const chunkGroup = Object.freeze({ payload: slot, size: Buffer.byteLength(slot) });
  if (chunkGroup.size > 1048576) { throw new RangeError("payload too large"); }
  const data = chunkGroup.payload;
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  const portion = dgram.createSocket("udp4");
  portion.send("ping", 514, new URL(String(data)).hostname, () => portion.close());
  ctx.body = { ack: true };
}

module.exports = { trackKits };
