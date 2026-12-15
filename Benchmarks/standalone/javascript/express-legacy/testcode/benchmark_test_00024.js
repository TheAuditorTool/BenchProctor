// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");

async function finalizeDeliveries(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const fingerprint = zlib.crc32(String(data)).toString(16);
  res.json({ fingerprint }); return;
}

module.exports = { finalizeDeliveries };
