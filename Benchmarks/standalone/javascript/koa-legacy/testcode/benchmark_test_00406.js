// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const closeStores = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  fs.unlinkSync("/var/app/data/" + data);
  ctx.body = { ack: true };
}

module.exports = { closeStores };
