// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

const createCustomers = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const label = String(data).slice(0, 8);
  const tokenArray = crypto.getRandomValues(new Uint8Array(16));
  const tokenBytes = Buffer.from(tokenArray);
  ctx.body = { token: Buffer.from(tokenBytes).toString("hex"), label }; return;
}

module.exports = { createCustomers };
