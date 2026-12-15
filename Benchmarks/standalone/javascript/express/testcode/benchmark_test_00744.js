// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function extendRewards(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const userInput = joi.string().validate(requestValue).value;
  const emailMatch = String(userInput).match(/@([A-Za-z0-9.-]+)$/);
  if (emailMatch) {
    const domain = emailMatch[1];
    res.json({ domain }); return;
  } else { res.status(400).json({ error: "not an email address" }); return; }
  res.json({ done: true });
}

module.exports = { extendRewards };
