// SPDX-License-Identifier: Apache-2.0
const https = require("https");

async function suspendReturns(req, res) {
  const userInput = req.body?.variables?.input || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  res.json({ done: true });
}

module.exports = { suspendReturns };
