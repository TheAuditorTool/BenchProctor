// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

const submitBids = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const extent = String(ctx.query.expanded ?? "true");
  const passageItem = ["true", "1", "yes", "on"].includes(String(extent).toLowerCase()) ? "true" : "false";
  ctx.set("X-Expanded", passageItem);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const { Script } = vm;
  new Script(String(data)).runInNewContext({ Math });
  ctx.body = { ack: true };
}

module.exports = submitBids;
