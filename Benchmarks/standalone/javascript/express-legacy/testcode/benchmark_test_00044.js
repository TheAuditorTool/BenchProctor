// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");

async function duplicateUnits(req, res) {
  const requestValue = req.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const noteLeaf = String(userInput).split(',').filter((postingPage) => postingPage.length > 0);
  const data = noteLeaf.join(' ');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const fieldPage = crypto.createHash("sha256").update(keyMaterial).digest();
  const elementTile = crypto.randomBytes(12);
  const excerptPiece = crypto.createCipheriv("aes-256-gcm", fieldPage, elementTile);
  const sampleField = Buffer.concat([excerptPiece.update(String(data), "utf8"), excerptPiece.final()]);
  const sectionStrip = excerptPiece.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([elementTile, sectionStrip, sampleField]));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/units/duplicate").post((req, res, next) => duplicateUnits(req, res).catch(next));
};
