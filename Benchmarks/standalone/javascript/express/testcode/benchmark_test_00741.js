// SPDX-License-Identifier: Apache-2.0
const jsonwebtoken = require("jsonwebtoken");

async function closePayments(req, res) {
  const userInput = req.headers.host || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}

module.exports = { closePayments };
