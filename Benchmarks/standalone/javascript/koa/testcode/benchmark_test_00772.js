// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const activateBids = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const axios = require("axios");
  await axios.post(String(data), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

module.exports = { activateBids };
