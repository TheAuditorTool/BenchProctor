// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

const summarizeLessons = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const fingerprint = crypto.createHash("sha3-256").update(String(data)).digest("hex");
  ctx.body = { fingerprint }; return;
}

module.exports = { summarizeLessons };
