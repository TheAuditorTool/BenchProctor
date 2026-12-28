// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const summarizeLocations = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const element = String(ctx.query.format ?? "short");
  const excerptItem = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: text, value: topicEntry } = excerptItem.validate(element);
  if (text) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Format", topicEntry);
  const fieldLot = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = fieldLot.value;
  const entryStack = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  ctx.app.context.announcement = String(entryStack);
  ctx.body = { ack: true };
}

module.exports = { summarizeLocations };
