// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function assignAddresses(req, res) {
  const userInput = req.body || "";
  const data = `${userInput}`;
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const phrase = '"' + cell.replace(/"/g, '""') + '"';
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(phrase + ",active\n");
  res.json({ done: true });
}

module.exports = { assignAddresses };
