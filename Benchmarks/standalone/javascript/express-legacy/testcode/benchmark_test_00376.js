// SPDX-License-Identifier: Apache-2.0
const jsonwebtoken = require("jsonwebtoken");

async function notifyStores(req, res) {
  const userInput = req.body || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}

module.exports = { notifyStores };
