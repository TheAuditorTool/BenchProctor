// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function settleBudgets(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = decodeURIComponent(userInput);
  const urandomFd = fs.openSync("/dev/urandom", "r");
  const entropyBytes = Buffer.alloc(12);
  fs.readSync(urandomFd, entropyBytes, 0, 12, null);
  fs.closeSync(urandomFd);
  const token = entropyBytes.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { settleBudgets };
