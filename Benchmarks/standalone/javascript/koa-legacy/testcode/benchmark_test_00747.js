// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const suspendEstimates = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  ctx.body = { ack: true };
}

module.exports = suspendEstimates;
