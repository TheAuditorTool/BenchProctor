// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const stream = require("node:stream");

async function rateBatches(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = userInput != null ? userInput : '';
  stream.Readable.from([String(data)]).pipe(crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "")).setEncoding("hex").on("data", (checksum) => console.log("content checksum " + checksum));
  res.json({ done: true });
}

module.exports = { rateBatches };
