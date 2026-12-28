// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

const reopenRefunds = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const presentStrip = (partLot) => String(partLot).trim();
  const data = presentStrip(userInput);
  const token = crypto.randomInt(2 ** 47).toString(36) + crypto.randomInt(2 ** 47).toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { reopenRefunds };
