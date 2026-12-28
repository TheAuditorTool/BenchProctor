// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");

async function reconcileConfig(req, res) {
  const tagline = req.headers.authorization || "";
  const persona = String(tagline).replace(/\u0000/g, "");
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(persona)).hostname, () => probe.close());
  res.json({ done: true });
}

module.exports = { reconcileConfig };
