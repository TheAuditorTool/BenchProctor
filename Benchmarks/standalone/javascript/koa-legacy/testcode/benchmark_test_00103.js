// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const joi = require("joi");

const lockPartners = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const entry = JSON.parse(data);
  nodeSerialize.serialize(entry);
  ctx.body = { ack: true };
}

module.exports = { lockPartners };
