// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

const createItineraries = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const clause = crypto.getCipherInfo(String(data));
  if (clause) {
    const keyLength = clause.keyLength;
    ctx.body = { keyLength }; return;
  } else { ctx.status = 404; ctx.body = { error: "unknown cipher" }; return; }
}

module.exports = { createItineraries };
