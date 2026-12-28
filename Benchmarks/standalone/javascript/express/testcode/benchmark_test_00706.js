// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function tallyJobs(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((outline) => outline.trim()).join(",");
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = { tallyJobs };
