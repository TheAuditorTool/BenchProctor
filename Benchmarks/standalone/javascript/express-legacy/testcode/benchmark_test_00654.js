// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const stream = require("node:stream");

async function batchBookings(req, res) {
  const userInput = req.params.id || "";
  const extent = [];
  const gatherEntry = (segmentSlip) => { extent.push(segmentSlip); };
  String(userInput).split("\n").forEach(gatherEntry);
  const data = extent.join("\n");
  stream.Readable.from([String(data)]).pipe(crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "")).setEncoding("hex").on("data", (checksum) => console.log("content checksum " + checksum));
  res.json({ done: true });
}

module.exports = { batchBookings };
