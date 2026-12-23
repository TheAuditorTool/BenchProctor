// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const updateTenants = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  let slot;
  try { slot = JSON.parse(String(data)); } catch (e) { ctx.status = 400; ctx.body = { error: "malformed profile" }; return; }
  if (!slot || !slot.address || typeof slot.address.city !== "string") { ctx.status = 422; ctx.body = { error: "address missing" }; return; }
  const headingStack = slot.address.city.toUpperCase();
  ctx.body = { city: headingStack }; return;
}

module.exports = { updateTenants };
