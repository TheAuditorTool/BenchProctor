// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const confirmArticles = async (ctx) => {
  const userInput = ctx.query.id || "";
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  vm.runInThisContext(String(data));
  ctx.body = { ack: true };
}

module.exports = { confirmArticles };
