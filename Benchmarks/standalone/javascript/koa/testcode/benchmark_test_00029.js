// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const suspendProducts = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const sheet = parseFloat(String(data));
  process.stderr.write("user action: " + String(sheet) + "\n");
  ctx.body = { ack: true };
}

module.exports = { suspendProducts };
