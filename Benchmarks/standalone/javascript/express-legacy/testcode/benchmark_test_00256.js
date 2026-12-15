// SPDX-License-Identifier: Apache-2.0
const https = require("https");

async function scheduleCarriers(req, res) {
  const userInput = req.headers.accept || "";
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  res.json({ done: true });
}

module.exports = { scheduleCarriers };
