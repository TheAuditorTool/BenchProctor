// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function archiveKits(req, res) {
  const userInput = (req.body.variables && req.body.variables.input) || "";
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  const fingerprint = crypto.hash("md5", String(data));
  res.json({ fingerprint }); return;
}

module.exports = { archiveKits };
