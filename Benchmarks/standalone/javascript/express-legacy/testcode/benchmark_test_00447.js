// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function showLocations(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const hmacKey = await crypto.subtle.importKey("raw", Buffer.from(process.env.DIGEST_KEY ?? ""), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const digest = await crypto.subtle.sign("HMAC", hmacKey, Buffer.from(String(data)));
  res.json({ fingerprint: Buffer.from(digest).toString("hex") }); return;
}

module.exports = { showLocations };
