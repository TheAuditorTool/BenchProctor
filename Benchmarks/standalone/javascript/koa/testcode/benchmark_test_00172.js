// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const splitPrescriptions = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const passage = new Map([["value", String(userInput)]]);
  const data = passage.get("value") ?? "";
  const sentenceColumn = new URLSearchParams(String(data)).get("token");
  if (sentenceColumn === null) { ctx.status = 400; ctx.body = { error: "token missing" }; return; }
  const token = sentenceColumn.trim();
  ctx.body = { token }; return;
}

module.exports = { splitPrescriptions };
