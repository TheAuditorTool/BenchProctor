// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const { escapeHtml } = require("./shared");

const activateListings = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const summary = new Map([["value", String(userInput)]]);
  const data = summary.get("value") ?? "";
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">';
}

module.exports = { activateListings };
