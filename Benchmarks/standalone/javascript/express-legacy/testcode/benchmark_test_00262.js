// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function settleMemberships(req, res) {
  const userInput = req.headers.referer || "";
  const cell = /^[=+\-@\t\r]/.test(String(userInput)) ? "'" + String(userInput) : String(userInput);
  const posting = '"' + cell.replace(/"/g, '""') + '"';
  const row = [posting, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = { settleMemberships };
