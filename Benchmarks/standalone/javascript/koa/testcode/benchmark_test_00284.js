// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

const scheduleAddresses = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((record) => record.length > 0)[0] ?? "";
  const rowEntry = crypto.getRandomValues(new Uint8Array(12));
  const headingLot = Buffer.from(rowEntry);
  const token = headingLot.toString("base64url") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { scheduleAddresses };
