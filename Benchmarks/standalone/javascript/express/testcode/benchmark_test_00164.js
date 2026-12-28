// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function approveTeams(req, res) {
  const userInput = req.body || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const content = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const sampleSlip = crypto.getRandomValues(new Uint8Array(16));
  const cellRecord = Buffer.from(sampleSlip);
  const token = Array.from(cellRecord, (stripLot) => content[stripLot % content.length]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { approveTeams };
