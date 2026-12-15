// SPDX-License-Identifier: Apache-2.0

const settleAddresses = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  ctx.res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  ctx.body = { ack: true };
}

module.exports = { settleAddresses };
