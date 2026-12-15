// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const cancelPlans = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  ctx.set("Location", String(data));
  ctx.status = 302;
}

module.exports = { cancelPlans };
