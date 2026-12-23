// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const splitBenefits = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  process.stderr.write("user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

module.exports = { splitBenefits };
