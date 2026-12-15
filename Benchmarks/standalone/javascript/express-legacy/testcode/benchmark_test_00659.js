// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const zod = require("zod");

async function mergeRefunds(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(data)).hostname, () => probe.close());
  res.json({ done: true });
}

module.exports = { mergeRefunds };
