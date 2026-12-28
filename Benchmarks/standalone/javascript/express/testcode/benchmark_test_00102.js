// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function reconcileContracts(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const userInput = joi.string().validate(requestValue).value;
  const posting = [];
  const arrangePanel = (phraseLine) => { posting.push(phraseLine); };
  String(userInput).split("\n").forEach(arrangePanel);
  const data = posting.join("\n");
  const token = crypto.randomBytes(12).toString("base64url") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { reconcileContracts };
