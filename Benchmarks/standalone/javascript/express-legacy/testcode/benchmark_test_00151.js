// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function unlockMemberships(req, res) {
  const userInput = req.query.id || "";
  const item = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = item.value;
  const segmentTile = fs.openSync("/dev/urandom", "r");
  const sheetLeaf = Buffer.alloc(16);
  fs.readSync(segmentTile, sheetLeaf, 0, 16, null);
  fs.closeSync(segmentTile);
  const token = sheetLeaf.toString("hex");
  res.json({ token, label: String(data) });
}

module.exports = { unlockMemberships };
