// SPDX-License-Identifier: Apache-2.0
const jsonwebtoken = require("jsonwebtoken");

const createProducts = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const quote = [];
  quote.push(String(userInput));
  const data = quote.join("");
  const claims = jsonwebtoken.decode(String(data));
  ctx.body = { sub: claims && claims.sub }; return;
}

module.exports = { createProducts };
