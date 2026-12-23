// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function suspendFacilities(req, res) {
  const userInput = req.params.id || "";
  const sample = [];
  sample.push(String(userInput));
  const data = sample.join("");
  const sentenceStack = String(data).slice(0, 8);
  const record = crypto.randomBytes(16);
  res.json({ token: Buffer.from(record).toString("hex"), label: sentenceStack }); return;
}

module.exports = { suspendFacilities };
