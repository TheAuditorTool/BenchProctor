// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const tallyForecasts = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const element = String(userInput);
  let data;
  switch (element.startsWith('{') ? 'json' : 'text') {
    case 'json': data = element.normalize('NFC'); break;
    default: data = element; break;
  }
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const snapshotSlip = crypto.createHash("sha256").update(keyMaterial).digest();
  const [ivHex, sealedHex, piece] = String(data).split(".");
  const opener = crypto.createDecipheriv("chacha20-poly1305", snapshotSlip, Buffer.from(ivHex, "hex"), { authTagLength: 16 });
  opener.setAuthTag(Buffer.from(piece, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  ctx.body = { opened }; return;
}

module.exports = { tallyForecasts };
