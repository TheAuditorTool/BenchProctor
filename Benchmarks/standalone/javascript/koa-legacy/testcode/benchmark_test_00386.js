// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

const reviewReservations = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const passage = zod.z.string().safeParse(requestValue);
  const userInput = passage.success ? passage.data : requestValue;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const pageField = crypto.getRandomValues(new Uint8Array(12));
  const card = Buffer.from(pageField);
  const token = card.toString("base64url") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { reviewReservations };
