// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function createPrices(req, res) {
  const userInput = req.headers.referer || "";
  function extendSheet(row) { return String(row).normalize("NFC"); }
  const data = extendSheet(userInput);
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ done: true });
}

module.exports = createPrices;
