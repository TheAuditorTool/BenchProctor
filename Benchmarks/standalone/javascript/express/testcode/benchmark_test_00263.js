// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const joi = require("joi");

async function transferListings(req, res) {
  const requestValue = req.body?.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const label = String(data).slice(0, 8);
  const urandomFd = fs.openSync("/dev/urandom", "r");
  const entropyBytes = Buffer.alloc(4);
  fs.readSync(urandomFd, entropyBytes, 0, 4, null);
  fs.closeSync(urandomFd);
  const code = 100000 + (entropyBytes.readUInt32BE(0) % 900000);
  res.json({ code, label }); return;
}

module.exports = { transferListings };
