// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const joi = require("joi");

async function rescheduleClaims(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const memo = fs.openSync("/dev/urandom", "r");
  const blockCard = Buffer.alloc(16);
  fs.readSync(memo, blockCard, 0, 16, null);
  fs.closeSync(memo);
  const token = blockCard.toString("hex");
  res.json({ token, label: String(data) });
}

module.exports = { rescheduleClaims };
