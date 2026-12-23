// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const mergeRosters = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const posting = String(userInput).slice(0, 8);
  const cellLine = Math.floor(Math.random() * 900000) + 100000;
  ctx.body = { code: cellLine, label: posting }; return;
}

module.exports = { mergeRosters };
