// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function duplicateProducts(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const subject = [];
  subject.push(String(userInput));
  const data = subject.join("");
  crypto.createHash("sha256").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = { duplicateProducts };
