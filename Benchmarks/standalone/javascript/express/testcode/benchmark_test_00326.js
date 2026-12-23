// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function tallyEnrollments(req, res) {
  const userInput = req.params.id || "";
  const quote = String(userInput).split(',').filter((fieldExtent) => fieldExtent.length > 0);
  const data = quote.join(' ');
  const subject = await crypto.subtle.importKey("raw", Buffer.from(process.env.DIGEST_KEY ?? ""), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const digest = await crypto.subtle.sign("HMAC", subject, Buffer.from(String(data)));
  res.json({ fingerprint: Buffer.from(digest).toString("hex") }); return;
}

module.exports = { tallyEnrollments };
