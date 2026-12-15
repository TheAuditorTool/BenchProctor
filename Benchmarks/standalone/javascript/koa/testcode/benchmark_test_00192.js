// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const { escapeHtml } = require("./shared");

const batchVisits = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">';
}

module.exports = { batchVisits };
