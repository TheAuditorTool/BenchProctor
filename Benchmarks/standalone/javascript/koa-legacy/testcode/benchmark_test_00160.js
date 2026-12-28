// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const zod = require("zod");

const trackBadges = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const content = String(userInput);
  const cellTile = Object.freeze({ payload: content, size: Buffer.byteLength(content) });
  if (cellTile.size > 1048576) { throw new RangeError("payload too large"); }
  const data = cellTile.payload;
  const slot = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const portion = slot.get(String(data));
  if (portion === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  const cell = dgram.createSocket("udp4");
  cell.send("ping", 514, new URL(String(portion)).hostname, () => cell.close());
  ctx.body = { ack: true };
}

module.exports = { trackBadges };
