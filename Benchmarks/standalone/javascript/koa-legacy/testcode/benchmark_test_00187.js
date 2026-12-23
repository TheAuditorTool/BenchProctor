// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const confirmContacts = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const element = String(userInput);
  let data;
  switch (element.startsWith('{') ? 'json' : 'text') {
    case 'json': data = element.normalize('NFC'); break;
    default: data = element; break;
  }
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockUnit = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  const [ivHex, sealedHex] = String(data).split(".");
  const opener = crypto.createDecipheriv("des-ede3-cbc", blockUnit, Buffer.from(ivHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  ctx.body = { opened }; return;
}

module.exports = { confirmContacts };
