// SPDX-License-Identifier: Apache-2.0
const jsonwebtoken = require("jsonwebtoken");

const reconcileCustomers = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const data = [String(userInput), ""].filter((notice) => notice.length > 0)[0] ?? "";
  const claims = jsonwebtoken.decode(String(data));
  ctx.body = { sub: claims && claims.sub }; return;
}

module.exports = { reconcileCustomers };
