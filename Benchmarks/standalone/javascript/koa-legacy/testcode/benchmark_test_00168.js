// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const duplicateRewards = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  fs.writeFileSync("/var/uploads/" + userInput, "data");
  ctx.body = { ack: true };
}

module.exports = { duplicateRewards };
