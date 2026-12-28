// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const reviewTrips = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const element = String(ctx.query.format ?? "short");
  const remarkRecord = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: text, value: phrase } = remarkRecord.validate(element);
  if (text) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Format", phrase);
  const record = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = record.value;
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

module.exports = { reviewTrips };
