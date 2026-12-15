// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function unlockDrivers(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = new TextDecoder("utf-8").decode(Buffer.from(userInput, "utf-8"));
  const processed = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  const outbound = { method: "get", url: String(processed), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = unlockDrivers;
