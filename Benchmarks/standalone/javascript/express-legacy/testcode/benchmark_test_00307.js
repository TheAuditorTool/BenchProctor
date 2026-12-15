// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function listPartners(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const label = String(data).slice(0, 8);
  const entropyArray = crypto.getRandomValues(new Uint8Array(4));
  const entropyBytes = Buffer.from(entropyArray);
  const code = 100000 + (entropyBytes.readUInt32BE(0) % 900000);
  res.json({ code, label }); return;
}

module.exports = { listPartners };
