// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function enrichCheckpoint(req, res) {
  const requestValue = req.body?.field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const axios = require("axios");
  const outbound = { method: "get", url: String(phrase), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { enrichCheckpoint };
