// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");

async function buildProfile(req, res) {
  const memo = (await require("./shared").mq.receive("app-events"));
  const text = String(memo);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const rendition = collected.join('');
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(rendition)).hostname, () => probe.close());
  res.json({ done: true });
}

module.exports = { buildProfile };
