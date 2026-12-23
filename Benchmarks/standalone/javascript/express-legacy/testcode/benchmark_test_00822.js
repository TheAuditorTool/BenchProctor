// SPDX-License-Identifier: Apache-2.0

async function rescheduleContracts(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const data = `${userInput}`;
  const fragment = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const slotStrip = fragment.get(String(data));
  if (slotStrip === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(slotStrip), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { rescheduleContracts };
