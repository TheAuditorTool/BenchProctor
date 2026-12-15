// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const tallyCoupons = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const urandomFd = fs.openSync("/dev/urandom", "r");
  const entropyBytes = Buffer.alloc(12);
  fs.readSync(urandomFd, entropyBytes, 0, 12, null);
  fs.closeSync(urandomFd);
  const token = entropyBytes.toString("hex") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = tallyCoupons;
