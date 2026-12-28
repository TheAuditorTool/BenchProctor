// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function notifyRefunds(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const text = userInput;
  const data = (text && text.length > 0) ? text : 'default';
  const quotePart = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => quotePart[Math.floor(Math.random() * quotePart.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { notifyRefunds };
