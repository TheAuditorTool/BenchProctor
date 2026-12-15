// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function rankCampaigns(req, res) {
  const userInput = req.body || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = rankCampaigns;
