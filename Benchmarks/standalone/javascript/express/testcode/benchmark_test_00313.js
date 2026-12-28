// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const stream = require("node:stream");

async function reopenChannels(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const snapshot = userInput;
  const data = (snapshot && snapshot.length > 0) ? snapshot : 'default';
  stream.Readable.from([String(data)]).pipe(crypto.createHash("md5")).setEncoding("hex").on("data", (checksum) => console.log("content checksum " + checksum));
  res.json({ done: true });
}

module.exports = reopenChannels;
