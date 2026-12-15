// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function summarizeBatch(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const summary = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(caption));
  const axios = require("axios");
  const outbound = { method: "get", url: String(summary), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { summarizeBatch };
