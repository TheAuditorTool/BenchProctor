// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const zod = require("zod");

async function mergeCheckpoint(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const footnote = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value) { return String(value).normalize("NFC"); }
  const consignment = normalize(footnote);
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(consignment)).hostname, () => probe.close());
  res.json({ done: true });
}

module.exports = { mergeCheckpoint };
