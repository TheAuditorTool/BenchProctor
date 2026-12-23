// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function archiveEnrollments(req, res) {
  const userInput = req.headers.referer || "";
  const partRecord = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = partRecord.value;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = archiveEnrollments;
