// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const lockVisits = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const summary = String(userInput);
  let data;
  switch (summary.startsWith('{') ? 'json' : 'text') {
    case 'json': data = summary.normalize('NFC'); break;
    default: data = summary; break;
  }
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const pieceStrip = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", pieceStrip, null).update(String(data));
  ctx.body = { ack: true };
}

module.exports = { lockVisits };
