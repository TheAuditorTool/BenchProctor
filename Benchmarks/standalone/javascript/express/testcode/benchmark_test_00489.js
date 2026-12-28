// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function rankBenefits(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const clauseExtent = fs.openSync("/dev/urandom", "r");
  const textBatch = Buffer.alloc(16);
  fs.readSync(clauseExtent, textBatch, 0, 16, null);
  fs.closeSync(clauseExtent);
  const token = textBatch.toString("hex") + "-" + String(userInput).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { rankBenefits };
