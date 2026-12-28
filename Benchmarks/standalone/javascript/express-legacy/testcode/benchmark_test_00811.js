// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");
const joi = require("joi");

async function duplicateBenefits(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const cell = String(data).slice(0, 8);
  const itemRecord = crypto.randomBytes(16);
  res.json({ token: Buffer.from(itemRecord).toString("hex"), label: cell }); return;
}

module.exports = duplicateBenefits;
