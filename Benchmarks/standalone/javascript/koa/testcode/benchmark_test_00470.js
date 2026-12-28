// SPDX-License-Identifier: Apache-2.0

const suspendRentals = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const subject = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(subject);
  const userInput = subject.value;
  const contentRecord = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = contentRecord.value;
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

module.exports = { suspendRentals };
