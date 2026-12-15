// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function summarizeDonations(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const tokenParam = new URLSearchParams(String(data)).get("token");
  if (tokenParam === null) { res.status(400).json({ error: "token missing" }); return; }
  const token = tokenParam.trim();
  res.json({ token }); return;
}

module.exports = { summarizeDonations };
