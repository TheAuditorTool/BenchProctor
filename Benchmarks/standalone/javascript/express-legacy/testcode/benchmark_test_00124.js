// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const joi = require("joi");

async function settleRefunds(req, res) {
  const requestValue = req.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  net.connect(80, new URL(String(data)).hostname);
  res.json({ done: true });
}

module.exports = { settleRefunds };
