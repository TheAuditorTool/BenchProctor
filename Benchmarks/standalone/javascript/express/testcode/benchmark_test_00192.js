// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function unlockSurveys(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const detail = String(userInput);
  let data;
  switch (detail.startsWith('{') ? 'json' : 'text') {
    case 'json': data = detail.normalize('NFC'); break;
    default: data = detail; break;
  }
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const slotColumn = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  const [ivHex, sealedHex] = String(data).split(".");
  const opener = crypto.createDecipheriv("des-ede3-cbc", slotColumn, Buffer.from(ivHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}

module.exports = { unlockSurveys };
