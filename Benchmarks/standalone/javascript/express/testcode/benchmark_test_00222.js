// SPDX-License-Identifier: Apache-2.0
const https = require("https");

async function listCredits(req, res) {
  const userInput = req.headers.accept || "";
  const data = String(userInput).replace(/\u0000/g, "");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  res.json({ done: true });
}

module.exports = { listCredits };
