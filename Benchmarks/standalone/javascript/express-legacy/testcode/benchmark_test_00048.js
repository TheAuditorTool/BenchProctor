// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function estimateReservations(req, res) {
  const userInput = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

module.exports = { estimateReservations };
