// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const zod = require("zod");

async function verifyRoster(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const [parcel] = String(phrase).split(',');
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(parcel)).hostname, () => probe.close());
  res.json({ done: true });
}

module.exports = { verifyRoster };
