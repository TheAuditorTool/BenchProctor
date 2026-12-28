// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const finalizeExpenses = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const clause = String(ctx.query.scale ?? "1.5");
  const phraseItem = parseFloat(String(clause));
  ctx.set("X-Scale", String(phraseItem));
  const caption = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = caption.value;
  new Function("return (" + String(data) + ");")();
  ctx.body = { ack: true };
}

module.exports = { finalizeExpenses };
