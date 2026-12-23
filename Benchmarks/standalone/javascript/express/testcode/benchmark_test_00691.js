// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");

async function approveExpenses(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const arrangePage = (notice) => String(notice).trim();
  const data = arrangePage(userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const sheetPart = crypto.createHash("sha256").update(keyMaterial).digest();
  const entry = crypto.randomBytes(12);
  const snapshot = crypto.createCipheriv("chacha20-poly1305", sheetPart, entry, { authTagLength: 16 });
  const excerpt = Buffer.concat([snapshot.update(String(data), "utf8"), snapshot.final()]);
  const snapshotStrip = snapshot.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([entry, snapshotStrip, excerpt]));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/expenses/approve").post(approveExpenses);
};
