// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function prioritizeCustomers(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const urandomFd = fs.openSync("/dev/urandom", "r");
  const entropyBytes = Buffer.alloc(16);
  fs.readSync(urandomFd, entropyBytes, 0, 16, null);
  fs.closeSync(urandomFd);
  const token = entropyBytes.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { prioritizeCustomers };
