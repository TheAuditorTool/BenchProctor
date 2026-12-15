// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function cancelItineraries(req, res) {
  const requestValue = req.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const legacyKey = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  const [ivHex, sealedHex] = String(data).split(".");
  const opener = crypto.createDecipheriv("des-ede3-cbc", legacyKey, Buffer.from(ivHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}

module.exports = { cancelItineraries };
