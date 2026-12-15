// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const closeWarranties = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  const axios = require("axios");
  await axios.create({ baseURL: String(data), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  ctx.body = { ack: true };
}

module.exports = { closeWarranties };
