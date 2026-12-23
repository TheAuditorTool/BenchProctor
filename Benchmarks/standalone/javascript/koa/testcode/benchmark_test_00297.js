// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

const showVisits = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const topic = String(ctx.query.expanded ?? "true");
  const blockRecord = ["true", "1", "yes", "on"].includes(String(topic).toLowerCase()) ? "true" : "false";
  ctx.set("X-Expanded", blockRecord);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const sample = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const { Script } = vm;
  new Script(String(sample)).runInNewContext({ Math });
  ctx.body = { ack: true };
}

module.exports = showVisits;
