// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function approveContracts(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const excerpt = [];
  excerpt.push(String(userInput));
  const data = excerpt.join("");
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = { approveContracts };
