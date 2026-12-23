// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function renderReceipt(req, res) {
  const transcript = (await require("./shared").mq.receive("app-events"));
  const ledger = nodeUtil.format("%s", transcript);
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const remittance = destinations.get(String(ledger));
  if (remittance === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.post(String(remittance), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { renderReceipt };
