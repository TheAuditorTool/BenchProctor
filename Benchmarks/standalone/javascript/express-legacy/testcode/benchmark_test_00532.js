// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function reserveClinics(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const draftSlip = String(userInput).split(',').filter((cell) => cell.length > 0);
  const data = draftSlip.join(' ');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const strip = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", strip, null).update(String(data));
  res.json({ done: true });
}

module.exports = { reserveClinics };
