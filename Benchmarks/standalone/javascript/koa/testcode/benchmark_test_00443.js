// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const submitPickups = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const { stringifySetCookie } = require("cookie");
  ctx.append(
    "Set-Cookie",
    stringifySetCookie({ name: "session", value: String(data), path: "/", httpOnly: true, sameSite: "strict" }),
  );
  ctx.body = { ack: true };
}

module.exports = { submitPickups };
