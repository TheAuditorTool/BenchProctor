// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const summarizeJobs = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const remark = userInput;
  const data = (remark && remark.length > 0) ? remark : 'default';
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

module.exports = { summarizeJobs };
