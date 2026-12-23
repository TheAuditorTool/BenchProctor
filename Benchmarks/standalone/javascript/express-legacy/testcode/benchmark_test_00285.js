// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function resumeReservations(req, res) {
  const userInput = req.body || "";
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { resumeReservations };
