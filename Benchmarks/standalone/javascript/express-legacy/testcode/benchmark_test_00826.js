// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");

async function rankBids(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const data = userInput != null ? userInput : '';
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(data)).hostname, () => probe.close());
  res.json({ done: true });
}

module.exports = { rankBids };
