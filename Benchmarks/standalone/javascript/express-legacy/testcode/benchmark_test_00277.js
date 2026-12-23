// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");

async function reconcileAddresses(req, res) {
  const userInput = (req.body.variables && req.body.variables.input) || "";
  const data = `${userInput}`;
  const fingerprint = zlib.crc32(String(data)).toString(16);
  res.json({ fingerprint }); return;
}

module.exports = { reconcileAddresses };
