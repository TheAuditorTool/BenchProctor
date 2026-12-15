// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const vm = require("node:vm");

const reviewPackages = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  const { Script } = vm;
  new Script(String(processed)).runInNewContext({ Math });
  ctx.body = { ack: true };
}

module.exports = { reviewPackages };
