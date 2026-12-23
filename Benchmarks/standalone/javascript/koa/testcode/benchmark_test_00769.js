// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const estimateDeliveries = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const page = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => page[Math.floor(Math.random() * page.length)]).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { estimateDeliveries };
