// SPDX-License-Identifier: Apache-2.0

const tallyBids = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const memo = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = memo.value;
  const { serialize } = require("cookie");
  ctx.append(
    "Set-Cookie",
    serialize("sid", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  ctx.body = { ack: true };
}

module.exports = tallyBids;
