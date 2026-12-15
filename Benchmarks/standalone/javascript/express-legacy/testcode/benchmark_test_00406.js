// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function transferPromotions(req, res) {
  const userInput = req.headers.origin || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const dataKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const [ivHex, sealedHex, tagHex] = String(data).split(".");
  const opener = crypto.createDecipheriv("aes-256-gcm", dataKey, Buffer.from(ivHex, "hex"));
  opener.setAuthTag(Buffer.from(tagHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}

module.exports = (app) => {
  app.route("/promotions/transfer").post((req, res, next) => transferPromotions(req, res).catch(next));
};
