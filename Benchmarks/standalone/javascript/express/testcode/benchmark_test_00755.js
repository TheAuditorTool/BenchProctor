// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function assignUnits(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const userInput = joi.string().validate(requestValue).value;
  const sample = [];
  const deriveRow = (postingBlock) => { sample.push(postingBlock); };
  String(userInput).split("\n").forEach(deriveRow);
  const data = sample.join("\n");
  const lodash = require("lodash");
  const content = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...content]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = assignUnits;
