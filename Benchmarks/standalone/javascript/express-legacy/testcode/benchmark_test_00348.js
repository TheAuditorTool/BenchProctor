// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function submitLeases(req, res) {
  const userInput = req.query.id || "";
  const record = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = record.value;
  const subjectPanel = crypto.getRandomValues(new Uint8Array(12));
  const item = Buffer.from(subjectPanel);
  const token = item.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { submitLeases };
