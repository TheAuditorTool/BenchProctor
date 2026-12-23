// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const activateForecasts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const blockPanel = String(data).slice(0, 8);
  const title = Math.floor(Math.random() * 900000) + 100000;
  ctx.body = { code: title, label: blockPanel }; return;
}

module.exports = { activateForecasts };
