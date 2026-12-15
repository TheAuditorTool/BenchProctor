// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const approveGuests = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

module.exports = approveGuests;
