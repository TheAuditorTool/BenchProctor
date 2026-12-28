// SPDX-License-Identifier: Apache-2.0

const finalizeVendors = async (ctx) => {
  const userInput = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const data = String(userInput).split(",").map((remark) => remark.trim()).join(",");
  const { stringifySetCookie } = require("cookie");
  ctx.append(
    "Set-Cookie",
    stringifySetCookie({ name: "__Host-token", value: String(data), path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  ctx.body = { ack: true };
}

module.exports = { finalizeVendors };
