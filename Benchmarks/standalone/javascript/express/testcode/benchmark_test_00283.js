// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function archiveReturns(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const note = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = note.value;
  const pieceLeaf = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (!pieceLeaf) { res.status(400).json({ error: "not an email address" }); return; }
  const row = pieceLeaf[1];
  res.json({ domain: row }); return;
}

module.exports = { archiveReturns };
