// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const rateClinics = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  const text = String(data).match(/@([A-Za-z0-9.-]+)$/)?.[1] ?? "";
  ctx.body = { domain: text }; return;
}

module.exports = { rateClinics };
