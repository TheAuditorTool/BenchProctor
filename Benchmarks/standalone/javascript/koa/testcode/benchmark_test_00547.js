// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const tallySuppliers = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const recordCount = parseInt(String(data), 10);
  const detail = new ArrayBuffer((recordCount * 64) >>> 0);
  ctx.body = { allocated: detail.byteLength }; return;
}

module.exports = { tallySuppliers };
