// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function priceClinics(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((extent) => extent.trim()).join(",");
  crypto.createHash("sha256").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = priceClinics;
