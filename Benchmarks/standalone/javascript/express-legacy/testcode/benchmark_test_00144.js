// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function rateTrips(req, res) {
  const userInput = req.body || "";
  const data = nodeUtil.format("%s", userInput);
  const sheet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => sheet[Math.floor(Math.random() * sheet.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { rateTrips };
