// SPDX-License-Identifier: Apache-2.0

const archiveDrivers = async (ctx) => {
  const userInput = ctx.request.body || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const { serialize } = require("cookie");
  ctx.append(
    "Set-Cookie",
    serialize("session", String(data), { path: "/", httpOnly: true, sameSite: "strict" }),
  );
  ctx.body = { ack: true };
}

module.exports = { archiveDrivers };
