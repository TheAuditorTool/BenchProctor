// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const stream = require("node:stream");

async function transferInstallments(req, res) {
  const userInput = req.params.id || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  stream.Readable.from([String(data)]).pipe(crypto.createHash("md5")).setEncoding("hex").on("data", (checksum) => console.log("content checksum " + checksum));
  res.json({ done: true });
}

module.exports = { transferInstallments };
