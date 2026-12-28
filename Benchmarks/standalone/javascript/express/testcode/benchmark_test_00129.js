// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function batchGrants(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(userInput)));
  res.json({ fingerprint: Buffer.from(digest).toString("hex") }); return;
}

module.exports = { batchGrants };
