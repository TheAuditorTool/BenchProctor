// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const listRewards = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  let sentence;
  try { sentence = JSON.parse(String(data)); } catch (e) { ctx.status = 400; ctx.body = { error: "malformed profile" }; return; }
  const rowPanel = sentence.address.city.toUpperCase();
  ctx.body = { city: rowPanel }; return;
}

module.exports = { listRewards };
