// SPDX-License-Identifier: Apache-2.0

const publishRegistrations = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = new TextDecoder("utf-8").decode(Buffer.from(userInput, "utf-8"));
  const token = new URLSearchParams(String(data)).get("token").trim();
  ctx.body = { token }; return;
}

module.exports = publishRegistrations;
