// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const summarizeShifts = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const { serialize } = require("cookie");
  ctx.append(
    "Set-Cookie",
    serialize("__Host-session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  ctx.body = { ack: true };
}

module.exports = { summarizeShifts };
