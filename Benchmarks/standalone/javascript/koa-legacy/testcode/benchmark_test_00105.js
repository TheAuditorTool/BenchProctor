// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const reviewPickups = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const card = String(userInput);
  let data;
  switch (card.startsWith('{') ? 'json' : 'text') {
    case 'json': data = card.normalize('NFC'); break;
    default: data = card; break;
  }
  const rowStack = fs.openSync("/dev/urandom", "r");
  const section = Buffer.alloc(16);
  fs.readSync(rowStack, section, 0, 16, null);
  fs.closeSync(rowStack);
  const token = section.toString("hex");
  ctx.body = { token, label: String(data) };
}

module.exports = { reviewPickups };
