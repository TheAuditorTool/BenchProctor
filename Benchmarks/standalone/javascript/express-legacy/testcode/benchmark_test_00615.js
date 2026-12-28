// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function restoreReservations(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const tile = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = tile;
  let sentenceRow;
  try { sentenceRow = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  const element = sentenceRow.address.city.toUpperCase();
  res.json({ city: element }); return;
}

module.exports = restoreReservations;
