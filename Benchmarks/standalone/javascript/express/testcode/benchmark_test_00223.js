// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const stream = require("node:stream");

async function assignChannels(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const blockRow = userInput;
  const data = (blockRow && blockRow.length > 0) ? blockRow : 'default';
  stream.Readable.from([String(data)]).pipe(crypto.createHash("blake2b512")).setEncoding("hex").on("data", (checksum) => console.log("content checksum " + checksum));
  res.json({ done: true });
}

module.exports = { assignChannels };
