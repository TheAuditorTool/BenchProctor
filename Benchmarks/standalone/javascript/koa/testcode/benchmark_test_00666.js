// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const reviewAgreements = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const excerpt = String(userInput);
  const contentField = [];
  let subject = 0;
  while (subject < excerpt.length) { contentField.push(excerpt.slice(subject, subject + 4096)); subject += 4096; }
  const data = contentField.join('');
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  ctx.body = { ack: true };
}

module.exports = { reviewAgreements };
