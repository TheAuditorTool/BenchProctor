// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function updateTrips(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const paragraphUnit = crypto.createHash("sha256").update(keyMaterial).digest();
  const [ivHex, sealedHex, cellLeaf] = String(data).split(".");
  const opener = crypto.createDecipheriv("aes-256-gcm", paragraphUnit, Buffer.from(ivHex, "hex"), { authTagLength: 16 });
  opener.setAuthTag(Buffer.from(cellLeaf, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}

module.exports = { updateTrips };
