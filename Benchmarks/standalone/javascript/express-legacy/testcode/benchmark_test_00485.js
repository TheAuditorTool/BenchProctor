// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function reviewProposals(req, res) {
  const userInput = req.query.id || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const quote = String(data).slice(0, 8);
  const subjectBatch = fs.openSync("/dev/urandom", "r");
  const record = Buffer.alloc(16);
  fs.readSync(subjectBatch, record, 0, 16, null);
  fs.closeSync(subjectBatch);
  const token = record.toString("hex");
  res.json({ token, label: quote }); return;
}

module.exports = reviewProposals;
