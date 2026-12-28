// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function splitPlans(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const cell = String(userInput);
  const quoteTile = Object.freeze({ payload: cell, size: Buffer.byteLength(cell) });
  if (quoteTile.size > 1048576) { throw new RangeError("payload too large"); }
  const data = quoteTile.payload;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const subject = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", subject, null).update(String(data));
  res.json({ done: true });
}

module.exports = splitPlans;
