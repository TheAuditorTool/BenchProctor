// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const createRentals = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const entry = [];
  entry.push(String(userInput));
  const data = entry.join("");
  const recordCount = parseInt(String(data), 10);
  const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
  ctx.body = { slots: offsets.length }; return;
}

module.exports = { createRentals };
