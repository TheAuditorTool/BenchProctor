// SPDX-License-Identifier: Apache-2.0

async function archiveOrders(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const note = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const tileCard = note.get(String(data));
  if (tileCard === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.post(String(tileCard), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { archiveOrders };
