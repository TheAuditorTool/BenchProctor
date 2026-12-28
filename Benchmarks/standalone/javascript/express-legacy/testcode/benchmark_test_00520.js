// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function submitRewards(req, res) {
  const userInput = req.query.id || "";
  const posting = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = posting.value;
  const slotPart = path.resolve("/var/app/data", data);
  if (!slotPart.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(slotPart, "utf8");
  res.send(fileContent);
}

module.exports = { submitRewards };
