// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

const transferContracts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  crypto.createHash("sha3-256").update(data).digest("hex");
  ctx.body = { ack: true };
}

module.exports = { transferContracts };
