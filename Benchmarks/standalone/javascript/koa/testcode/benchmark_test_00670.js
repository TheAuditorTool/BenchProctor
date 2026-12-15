// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const confirmVouchers = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const label = String(data).slice(0, 8);
  const urandomFd = fs.openSync("/dev/urandom", "r");
  const tokenBytes = Buffer.alloc(16);
  fs.readSync(urandomFd, tokenBytes, 0, 16, null);
  fs.closeSync(urandomFd);
  const token = tokenBytes.toString("hex");
  ctx.body = { token, label }; return;
}

module.exports = { confirmVouchers };
