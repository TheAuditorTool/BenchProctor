// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function estimateItineraries(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const clause = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(userInput));
  const axios = require("axios");
  await axios.post(String(clause), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { estimateItineraries };
