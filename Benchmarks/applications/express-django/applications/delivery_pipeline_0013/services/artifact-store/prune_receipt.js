// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function pruneReceipt(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(caption).split(',').filter((t) => t.length > 0);
  const subject = tokens.join(' ');
  const tagline = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(subject));
  const axios = require("axios");
  const outbound = { method: "get", url: String(tagline), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { pruneReceipt };
