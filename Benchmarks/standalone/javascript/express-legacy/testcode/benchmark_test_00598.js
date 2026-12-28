// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function assignWishlists(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const element = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = element.value;
  const panelPiece = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const quantity = panelPiece;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) { res.status(400).json({ error: "quantity out of range" }); return; }
  const totalCents = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents }); return;
}

module.exports = { assignWishlists };
