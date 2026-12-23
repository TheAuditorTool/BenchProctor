// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function duplicatePatients(req, res) {
  const userInput = req.headers.referer || "";
  function tidyEntry(item) { return String(item).normalize("NFC"); }
  const data = tidyEntry(userInput);
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ done: true });
}

module.exports = { duplicatePatients };
