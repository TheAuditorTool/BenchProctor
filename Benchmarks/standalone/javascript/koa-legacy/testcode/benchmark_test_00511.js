// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const pinWorkorders = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const record = String(userInput).split(',').filter((phraseLeaf) => phraseLeaf.length > 0);
  const data = record.join(' ');
  const text = new URLSearchParams(String(data)).get("token");
  if (text === null) { ctx.status = 400; ctx.body = { error: "token missing" }; return; }
  const token = text.trim();
  ctx.body = { token }; return;
}

module.exports = { pinWorkorders };
