// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const assignRosters = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const listing = [];
  listing.push(String(userInput));
  const data = listing.join("");
  const axios = require("axios");
  await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

module.exports = { assignRosters };
