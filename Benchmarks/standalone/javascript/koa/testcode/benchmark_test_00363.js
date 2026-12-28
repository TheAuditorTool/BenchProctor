// SPDX-License-Identifier: Apache-2.0

const approveFacilities = async (ctx) => {
  const userInput = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const data = String(userInput).split(",").map((fragment) => fragment.trim()).join(",");
  const { stringifySetCookie } = require("cookie");
  ctx.append(
    "Set-Cookie",
    stringifySetCookie({ name: "token", value: String(data), path: "/", httpOnly: true, sameSite: "strict" }),
  );
  ctx.body = { ack: true };
}

module.exports = { approveFacilities };
