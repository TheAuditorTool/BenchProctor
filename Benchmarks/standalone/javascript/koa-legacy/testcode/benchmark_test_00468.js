// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");

const unlockPayments = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(processed)).hostname, () => probe.close());
  ctx.body = { ack: true };
}

module.exports = { unlockPayments };
