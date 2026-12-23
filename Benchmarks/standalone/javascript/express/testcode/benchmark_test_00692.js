// SPDX-License-Identifier: Apache-2.0

async function settleDiscounts(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  let piece;
  try { piece = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  const sentencePanel = piece.address.city.toUpperCase();
  res.json({ city: sentencePanel }); return;
}

module.exports = { settleDiscounts };
