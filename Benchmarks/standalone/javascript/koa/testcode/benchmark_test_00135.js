// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const planPrograms = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const strip = String(userInput);
  let data;
  switch (strip.startsWith('{') ? 'json' : 'text') {
    case 'json': data = strip.normalize('NFC'); break;
    default: data = strip; break;
  }
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  ctx.body = { total }; return;
}

module.exports = { planPrograms };
