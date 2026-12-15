// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

const updateCollections = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const processed = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  http.get(processed);
  ctx.body = { ack: true };
}

module.exports = { updateCollections };
