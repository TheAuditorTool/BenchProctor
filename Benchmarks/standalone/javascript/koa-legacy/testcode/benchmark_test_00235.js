// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const prioritizeTrips = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((field) => field.length > 0)[0] ?? "";
  let rowSlip;
  try { rowSlip = JSON.parse(String(data)); } catch (lookupFault) { ctx.status = 400; ctx.body = { error: "malformed profile" }; return; }
  const heading = rowSlip.address.city.toUpperCase();
  ctx.body = { city: heading }; return;
}

module.exports = { prioritizeTrips };
