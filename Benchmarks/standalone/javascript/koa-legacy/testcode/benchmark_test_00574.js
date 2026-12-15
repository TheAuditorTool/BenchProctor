// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const showPrograms = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const lodash = require("lodash");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...alphabet]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = showPrograms;
