// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const listLeads = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  ctx.cookies.set("session", data, { secure: false, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

module.exports = { listLeads };
