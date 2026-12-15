// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");
const nodeUtil = require("util");

async function transferLeads(req, res) {
  const userInput = req.params.id || "";
  const data = nodeUtil.format("%s", userInput);
  const fingerprint = zlib.crc32(String(data)).toString(16);
  res.json({ fingerprint }); return;
}

module.exports = { transferLeads };
