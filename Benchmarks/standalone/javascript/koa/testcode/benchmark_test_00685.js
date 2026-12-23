// SPDX-License-Identifier: Apache-2.0

const updateRentals = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sentence = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = sentence.value;
  const topicUnit = new URLSearchParams(String(data)).get("token");
  if (topicUnit !== null) {
    const token = topicUnit.trim();
    ctx.body = { token }; return;
  } else { ctx.status = 400; ctx.body = { error: "token missing" }; return; }
  ctx.body = { ack: true };
}

module.exports = { updateRentals };
