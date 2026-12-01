// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");
const stream = require("node:stream");

async function BenchmarkTest00306(req, res) {
  const userInput = req.params.id || "";
  const data = nodeUtil.format("%s", userInput);
  stream.Readable.from([String(data)]).pipe(crypto.createHash("md5")).setEncoding("hex").on("data", (checksum) => console.log("content checksum " + checksum));
  res.json({ done: true });
}

module.exports = { BenchmarkTest00306 };
