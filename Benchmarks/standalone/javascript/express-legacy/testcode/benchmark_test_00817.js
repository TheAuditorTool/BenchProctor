// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function settleCategories(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => alphabet[crypto.randomInt(alphabet.length)]).join("") + "-" + String(userInput).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { settleCategories };
