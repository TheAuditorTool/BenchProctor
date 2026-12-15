// SPDX-License-Identifier: Apache-2.0
const jsonwebtoken = require("jsonwebtoken");

async function tallyLeases(req, res) {
  const userInput = req.body || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}

module.exports = tallyLeases;
