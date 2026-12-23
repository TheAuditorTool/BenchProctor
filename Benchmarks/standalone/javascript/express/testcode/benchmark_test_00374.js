// SPDX-License-Identifier: Apache-2.0
const jsonwebtoken = require("jsonwebtoken");

async function reopenAccounts(req, res) {
  const userInput = req.body || "";
  const [data] = String(userInput).split(',');
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}

module.exports = { reopenAccounts };
