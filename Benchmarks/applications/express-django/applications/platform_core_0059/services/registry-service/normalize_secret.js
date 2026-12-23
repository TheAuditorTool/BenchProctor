// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const zod = require("zod");

async function normalizeSecret(req, res) {
  const requestValue = req.body?.item?.value || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const summary = _boundInput.success ? _boundInput.data : requestValue;
  const handshake = [String(summary), ""].filter((item) => item.length > 0)[0] ?? "";
  net.connect(80, new URL(String(handshake)).hostname);
  res.json({ done: true });
}

module.exports = { normalizeSecret };
