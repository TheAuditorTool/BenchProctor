// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function extendLoans(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = { extendLoans };
