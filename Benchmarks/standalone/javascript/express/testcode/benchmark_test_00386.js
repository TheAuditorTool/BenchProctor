// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function transferShifts(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  const label = String(data).slice(0, 8);
  const tokenArray = crypto.getRandomValues(new Uint8Array(16));
  const tokenBytes = Buffer.from(tokenArray);
  res.json({ token: Buffer.from(tokenBytes).toString("hex"), label }); return;
}

module.exports = { transferShifts };
