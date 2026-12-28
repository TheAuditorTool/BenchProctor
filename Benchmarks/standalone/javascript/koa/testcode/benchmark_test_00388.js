// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const notifyCarts = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const subject = zod.z.string().safeParse(requestValue);
  const userInput = subject.success ? subject.data : requestValue;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const textPart = String(data).slice(0, 8);
  const clause = Math.floor(Math.random() * 900000) + 100000;
  ctx.body = { code: clause, label: textPart }; return;
}

module.exports = notifyCarts;
