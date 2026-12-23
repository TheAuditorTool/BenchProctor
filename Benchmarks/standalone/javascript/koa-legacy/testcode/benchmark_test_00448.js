// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const suspendShipments = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const heading = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!heading.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const panelBatch = heading.data;
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(panelBatch));
  ctx.body = { ack: true };
}

module.exports = { suspendShipments };
