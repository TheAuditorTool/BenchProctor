// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const finalizeMenus = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  const sample = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await fetch(String(sample), { redirect: "manual" });
  ctx.body = { ack: true };
}

module.exports = finalizeMenus;
