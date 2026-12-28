// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const finalizeRentals = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const text = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = text;
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { ctx.status = 400; ctx.body = { error: "malformed profile" }; return; }
  const city = profile.address.city.toUpperCase();
  ctx.body = { city }; return;
}

module.exports = { finalizeRentals };
