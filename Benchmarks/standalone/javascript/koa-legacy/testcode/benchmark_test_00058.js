// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

const prioritizeArticles = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  http.get(data);
  ctx.body = { ack: true };
}

module.exports = prioritizeArticles;
