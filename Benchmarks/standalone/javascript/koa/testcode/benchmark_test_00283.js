// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const tallyTours = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const summary = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = summary.value;
  const axios = require("axios");
  await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

module.exports = { tallyTours };
