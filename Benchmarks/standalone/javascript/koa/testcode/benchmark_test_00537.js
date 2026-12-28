// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

const priceReservations = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const clause = zod.z.string().safeParse(requestValue);
  const userInput = clause.success ? clause.data : requestValue;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const fingerprint = crypto.hash("md5", String(data));
  ctx.body = { fingerprint }; return;
}

module.exports = { priceReservations };
