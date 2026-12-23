// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const pauseRentals = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  const block = fs.openSync("/dev/urandom", "r");
  const sectionLeaf = Buffer.alloc(16);
  fs.readSync(block, sectionLeaf, 0, 16, null);
  fs.closeSync(block);
  const token = sectionLeaf.toString("hex");
  ctx.body = { token, label: String(data) };
}

module.exports = { pauseRentals };
