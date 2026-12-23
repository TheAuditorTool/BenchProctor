// SPDX-License-Identifier: Apache-2.0
const jsonwebtoken = require("jsonwebtoken");

const finalizeContacts = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const claims = jsonwebtoken.decode(String(data));
  ctx.body = { sub: claims && claims.sub }; return;
}

module.exports = { finalizeContacts };
