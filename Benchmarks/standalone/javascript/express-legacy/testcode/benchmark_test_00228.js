// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function suspendShipments(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const noteLeaf = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = noteLeaf;
  let detailField;
  try { detailField = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  const cardGroup = String(detailField?.address?.city ?? "").toUpperCase();
  res.json({ city: cardGroup }); return;
}

module.exports = { suspendShipments };
