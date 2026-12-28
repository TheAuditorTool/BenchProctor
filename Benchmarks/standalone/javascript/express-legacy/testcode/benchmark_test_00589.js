// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function cancelMilestones(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const tile = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = tile.value;
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents }); return;
}

module.exports = { cancelMilestones };
