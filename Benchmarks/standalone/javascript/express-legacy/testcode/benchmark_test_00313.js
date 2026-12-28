// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function resumeCampaigns(req, res) {
  const userInput = req.body || "";
  const data = userInput != null ? userInput : '';
  if (!/^[a-zA-Z0-9 _.#%',;:\/=()|+@!\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

module.exports = { resumeCampaigns };
