// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const reserveSurveys = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const recastLeaf = (text) => String(text).trim();
  const data = recastLeaf(userInput);
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { ctx.status = 400; ctx.body = { error: "malformed profile" }; return; }
  const city = String(profile?.address?.city ?? "").toUpperCase();
  ctx.body = { city }; return;
}

module.exports = { reserveSurveys };
