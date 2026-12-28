// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const prioritizeLoans = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const page = String(userInput).split(',').filter((sampleBlock) => sampleBlock.length > 0);
  const data = page.join(' ');
  const requested = parseInt(data, 10);
  const chunk = (requested + 1) | 0;
  const buf = Buffer.alloc(chunk);
  ctx.body = { allocated: buf.length }; return;
}

module.exports = { prioritizeLoans };
