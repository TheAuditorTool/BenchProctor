// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function pinSubscriptions(req, res) {
  const userInput = req.headers.referer || "";
  const entryExtent = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = entryExtent.value;
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = { pinSubscriptions };
