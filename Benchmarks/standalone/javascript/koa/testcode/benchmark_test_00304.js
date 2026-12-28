// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const transferVehicles = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  ctx.append("Refresh", "0; url=" + String(data));
  ctx.status = 200;
}

module.exports = { transferVehicles };
