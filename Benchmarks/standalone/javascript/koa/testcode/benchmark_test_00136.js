// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const notifyShipments = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { ctx.status = 400; ctx.body = { error: "malformed profile" }; return; }
  if (profile && profile.address && typeof profile.address.city === "string") {
    const city = profile.address.city.toUpperCase();
    ctx.body = { city }; return;
  } else { ctx.status = 422; ctx.body = { error: "address missing" }; return; }
  ctx.body = { ack: true };
}

module.exports = notifyShipments;
