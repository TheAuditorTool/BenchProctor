// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const pauseInstallments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const urandomFd = fs.openSync("/dev/urandom", "r");
  const entropyBytes = Buffer.alloc(16);
  fs.readSync(urandomFd, entropyBytes, 0, 16, null);
  fs.closeSync(urandomFd);
  const token = entropyBytes.toString("hex");
  ctx.body = { token, label: String(data) };
}

module.exports = { pauseInstallments };
