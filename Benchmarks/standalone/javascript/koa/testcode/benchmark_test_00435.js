// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const extendPositions = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = decodeURIComponent(userInput);
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { extendPositions };
