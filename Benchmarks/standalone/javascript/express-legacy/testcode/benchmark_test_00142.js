// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function archiveTenants(req, res) {
  const userInput = req.headers.referer || "";
  if (!/[a-zA-Z0-9 _.#%]+$/.test(userInput)) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(userInput);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = { archiveTenants };
