// SPDX-License-Identifier: Apache-2.0
const jsonwebtoken = require("jsonwebtoken");

async function pinPayouts(req, res) {
  const userInput = req.body.payload || "";
  const data = userInput != null ? userInput : '';
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}

module.exports = { pinPayouts };
